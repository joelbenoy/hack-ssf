const { TelegramBot } = require('node-telegram-bot-api');
const path = require('path');
const fs = require('fs');
const jwt = require('jsonwebtoken');
const QRCode = require('qrcode');
const db = require('./db');
const { classifyText, CATEGORIES } = require('./classifier');
const { extractTextFromImage, extractTextFromPDF } = require('./ocr');

const token = process.env.TELEGRAM_BOT_TOKEN;
const appBaseUrl = process.env.APP_BASE_URL || 'http://localhost:5173';
const jwtSecret = process.env.JWT_SECRET || 'fallback-secret-key';

let bot;

// Store user's last search results temporarily in memory to map short indices (e.g., "1", "2") to MongoDB ObjectIds
const userSessions = {};

function initBot() {
  if (!token) {
    console.error('TELEGRAM_BOT_TOKEN is not set in environment. Telegram bot will not start.');
    return;
  }

  // Create uploads folder if it doesn't exist
  const uploadsDir = path.join(__dirname, 'uploads');
  if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir, { recursive: true });
  }

  bot = new TelegramBot(token, { polling: true });
  console.log('Telegram bot started in POLLING mode.');

  // Handle /start command
  bot.onText(/\/start/, async (msg) => {
    const chatId = msg.chat.id;
    try {
      let user = await db.findUserByTelegramId(msg.from.id);
      if (!user) {
        user = await db.createUser({
          telegramUserId: msg.from.id,
          telegramUsername: msg.from.username,
          displayName: msg.from.first_name + (msg.from.last_name ? ' ' + msg.from.last_name : '')
        });
      }

      const pid = String(msg.from.id).slice(-6);
      const welcomeMessage = `Welcome to *MediVault Chat*, ${user.displayName}! 🏥🔒\n\n` +
        `🆔 *Your Patient ID*: \`${pid}\`\n\n` +
        `Your personal, secure, and searchable medical record locker.\n\n` +
        `*What you can do here:*\n` +
        `1. *Upload Records*: Send me pictures, screenshots, or PDFs of prescriptions, bills, lab reports, or discharge summaries. I'll scan them, extract details, and save them to your vault.\n` +
        `2. *Search*: Just ask me in natural language! For example:\n` +
        `   - "Show my prescriptions"\n` +
        `   - "Show pharmacy bills from last month"\n` +
        `   - "Get latest laboratory report"\n` +
        `3. *Share*: Once you search and see your files, you can share selected records securely with a doctor or pharmacy by typing:\n` +
        `   \`/share [Record Number]\` (e.g. \`/share 1\` or \`/share 1 2\`)\n` +
        `   I'll generate an expiring QR code and a read-only link.`;

      bot.sendMessage(chatId, welcomeMessage, { parse_mode: 'Markdown' });
    } catch (err) {
      console.error('Error in /start:', err);
      bot.sendMessage(chatId, 'Sorry, something went wrong while setting up your profile.');
    }
  });

  // Handle incoming documents and images
  bot.on('message', async (msg) => {
    const chatId = msg.chat.id;
    
    // Skip command text messages
    if (msg.text && msg.text.startsWith('/')) return;

    // Handle files (photos or documents)
    const isPhoto = msg.photo && msg.photo.length > 0;
    const isDocument = msg.document;

    if (isPhoto || isDocument) {
      try {
        let user = await db.findUserByTelegramId(msg.from.id);
        if (!user) {
          user = await db.createUser({
            telegramUserId: msg.from.id,
            telegramUsername: msg.from.username,
            displayName: msg.from.first_name + (msg.from.last_name ? ' ' + msg.from.last_name : '')
          });
        }

        // Get Telegram file ID
        let fileId, fileName, mimeType;
        if (isPhoto) {
          const photoObj = msg.photo[msg.photo.length - 1];
          fileId = photoObj.file_id;
          fileName = `photo_${Date.now()}.jpg`;
          mimeType = 'image/jpeg';
        } else {
          fileId = msg.document.file_id;
          fileName = msg.document.file_name || `doc_${Date.now()}`;
          mimeType = msg.document.mime_type || 'application/octet-stream';
        }

        // Allow only image/jpeg, image/png, application/pdf
        const allowedTypes = ['image/jpeg', 'image/png', 'application/pdf'];
        if (!allowedTypes.includes(mimeType)) {
          return bot.sendMessage(chatId, '❌ Unsupported file type. Please upload a PDF or an image (JPG/PNG).');
        }

        bot.sendMessage(chatId, '⏳ Processing file... Running OCR and classifying document.');

        // Download file from Telegram
        const filePath = await bot.downloadFile(fileId, path.join(__dirname, 'uploads'));
        const fileBasename = path.basename(filePath);
        // Serve statically from our server PORT (default 5000)
        const fileUrl = `${process.env.SERVER_URL || 'http://localhost:5000'}/uploads/${fileBasename}`;

        // Perform OCR text extraction
        let extractedText = '';
        if (mimeType === 'application/pdf') {
          extractedText = await extractTextFromPDF(filePath);
        } else {
          extractedText = await extractTextFromImage(filePath);
        }

        // Classify extracted text
        const classification = classifyText(extractedText);

        // Upload limits checks (max 20 uploads a day)
        const todayStart = new Date();
        todayStart.setHours(0, 0, 0, 0);
        
        const uploadsToday = await db.findDocuments({
          userId: user._id,
          createdAt: { $gte: todayStart }
        });

        if (uploadsToday.length >= 20) {
          if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
          return bot.sendMessage(chatId, '⚠️ Daily upload limit reached (Max 20 documents per day).');
        }

        if (!classification.isMedical) {
          // Reject clearly non-medical
          if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
          return bot.sendMessage(chatId, '❌ Rejected: This document does not appear to be a medical record (confidence score too low).');
        }

        // Handle confirmation vs direct acceptance
        let status = 'accepted';
        let responseMsg = '';

        if (classification.confidence >= 0.75) {
          status = 'accepted';
          
          const docDateFormatted = classification.documentDate
            ? new Date(classification.documentDate).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })
            : 'Unknown Date';

          responseMsg = `✅ *Saved to Vault!*\n\n` +
            `📂 *Type*: ${classification.documentType}\n` +
            `🏢 *Provider*: ${classification.providerName || 'Unknown Provider'}\n` +
            `📅 *Date*: ${docDateFormatted}\n` +
            (classification.doctorName ? `👨‍⚕️ *Doctor*: Dr. ${classification.doctorName}\n` : '') +
            (classification.amount ? `💳 *Amount*: ₹${classification.amount}\n` : '') +
            `📊 *Confidence*: ${(classification.confidence * 100).toFixed(0)}%\n\n` +
            `_You can now search for this record or generate a QR code to share it._`;
        } else {
          status = 'needs_confirmation';
          responseMsg = `🧐 *Record Detected with Moderate Confidence (${(classification.confidence * 100).toFixed(0)}%)*\n\n` +
            `I classified this as a *${classification.documentType}* from *${classification.providerName || 'Unknown Provider'}*.\n\n` +
            `Please confirm the correct category using the buttons below:`;
        }

        const docRecord = await db.createDocument({
          userId: user._id,
          fileUrl,
          filePath,
          fileType: mimeType,
          documentType: classification.documentType,
          documentDate: classification.documentDate || new Date(),
          providerName: classification.providerName || 'Unknown Provider',
          doctorName: classification.doctorName,
          amount: classification.amount,
          summary: classification.reason,
          extractedText,
          confidence: classification.confidence,
          status
        });

        if (status === 'accepted') {
          bot.sendMessage(chatId, responseMsg, { parse_mode: 'Markdown' });
        } else {
          // Send with inline keyboard options
          const categories = [
            CATEGORIES.PRESCRIPTION, CATEGORIES.LAB_REPORT, CATEGORIES.PHARMACY_BILL,
            CATEGORIES.HOSPITAL_BILL, CATEGORIES.MEDICAL_RECEIPT, CATEGORIES.DISCHARGE_SUMMARY
          ];
          
          const keyboard = categories.map(cat => ([{
            text: cat,
            callback_data: `confirm:${docRecord._id}:${cat}`
          }]));
          keyboard.push([{ text: '❌ Reject / Delete', callback_data: `reject:${docRecord._id}` }]);

          bot.sendMessage(chatId, responseMsg, {
            parse_mode: 'Markdown',
            reply_markup: { inline_keyboard: keyboard }
          });
        }

      } catch (err) {
        console.error('Error processing document upload:', err);
        bot.sendMessage(chatId, '❌ Failed to process the document. Please ensure it is a clearly readable image or PDF.');
      }
    } else if (msg.text) {
      // Handle natural language searches
      try {
        let user = await db.findUserByTelegramId(msg.from.id);
        if (!user) {
          user = await db.createUser({
            telegramUserId: msg.from.id,
            telegramUsername: msg.from.username,
            displayName: msg.from.first_name + (msg.from.last_name ? ' ' + msg.from.last_name : '')
          });
        }

        const queryText = msg.text.trim();
        const filters = parseNaturalLanguageQuery(queryText);
        filters.userId = user._id;
        filters.status = 'accepted';

        const docs = await db.findDocuments(filters);

        if (docs.length === 0) {
          return bot.sendMessage(chatId, `🔍 No records found matching: "${queryText}". Try asking for "prescriptions", "bills", or "lab reports".`);
        }

        // Save search results in user session for /share references
        userSessions[chatId] = docs.map(d => d._id);

        let response = `🔍 *Search Results for "${queryText}":*\n\n`;
        docs.forEach((doc, idx) => {
          const docDateFormatted = doc.documentDate
            ? new Date(doc.documentDate).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })
            : 'Unknown Date';
          response += `*${idx + 1}.* [${doc.documentType}] from *${doc.providerName}* on ${docDateFormatted}\n`;
          if (doc.doctorName) response += `   👨‍⚕️ Dr. ${doc.doctorName}\n`;
          if (doc.amount) response += `   💳 Amount: ₹${doc.amount}\n`;
          response += `\n`;
        });

        response += `💡 To share specific records, reply with:\n\`/share [Numbers]\` (e.g. \`/share 1\` or \`/share 1 2\`)`;
        bot.sendMessage(chatId, response, { parse_mode: 'Markdown' });

      } catch (err) {
        console.error('Error handling text search:', err);
        bot.sendMessage(chatId, 'Sorry, I couldn\'t process your search query right now.');
      }
    }
  });

  // Handle Callback Queries (Confirm Category / Reject)
  bot.on('callback_query', async (callbackQuery) => {
    const message = callbackQuery.message;
    const data = callbackQuery.data;
    const chatId = message.chat.id;

    const parts = data.split(':');
    const action = parts[0];
    const docId = parts[1];

    try {
      const doc = await db.findDocumentById(docId);
      if (!doc) {
        return bot.answerCallbackQuery(callbackQuery.id, { text: 'Record not found.' });
      }

      if (action === 'confirm') {
        const confirmedCategory = parts[2];
        await db.updateDocumentById(docId, {
          documentType: confirmedCategory,
          status: 'accepted',
          confidence: 1.0
        });

        bot.answerCallbackQuery(callbackQuery.id, { text: `Confirmed as ${confirmedCategory}!` });
        
        const docDateFormatted = doc.documentDate
          ? new Date(doc.documentDate).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })
          : 'Unknown Date';

        const updatedMsg = `✅ *Saved to Vault! (Confirmed)*\n\n` +
          `📂 *Type*: ${confirmedCategory}\n` +
          `🏢 *Provider*: ${doc.providerName}\n` +
          `📅 *Date*: ${docDateFormatted}\n` +
          (doc.doctorName ? `👨‍⚕️ *Doctor*: Dr. ${doc.doctorName}\n` : '') +
          (doc.amount ? `💳 *Amount*: ₹${doc.amount}\n` : '') +
          `📊 *Confidence*: 100% (Confirmed)\n\n` +
          `_Record has been moved to your secure vault._`;

        bot.editMessageText(updatedMsg, {
          chat_id: chatId,
          message_id: message.message_id,
          parse_mode: 'Markdown'
        });
      } else if (action === 'reject') {
        if (doc.filePath && fs.existsSync(doc.filePath)) {
          fs.unlinkSync(doc.filePath);
        }
        await db.deleteDocumentById(docId);

        bot.answerCallbackQuery(callbackQuery.id, { text: 'Record rejected and deleted.' });
        bot.editMessageText('❌ *Record rejected and deleted from quarantine.*', {
          chat_id: chatId,
          message_id: message.message_id,
          parse_mode: 'Markdown'
        });
      }
    } catch (err) {
      console.error('Error handling callback query:', err);
      bot.answerCallbackQuery(callbackQuery.id, { text: 'Error executing selection.' });
    }
  });

  // Handle /share command
  bot.onText(/\/share(?:\s+(.+))?/, async (msg, match) => {
    const chatId = msg.chat.id;
    const arg = match[1];

    if (!arg) {
      return bot.sendMessage(chatId, '💡 Please specify record numbers from your last search. Example: `/share 1` or `/share 1 2`');
    }

    try {
      const user = await db.findUserByTelegramId(msg.from.id);
      const lastSearchResults = userSessions[chatId];

      if (!lastSearchResults || lastSearchResults.length === 0) {
        return bot.sendMessage(chatId, '🔍 You haven\'t searched for any records recently. Please perform a search first.');
      }

      // Parse selection indices
      const indices = arg.split(/\s+/).map(x => parseInt(x) - 1).filter(x => !isNaN(x) && x >= 0 && x < lastSearchResults.length);

      if (indices.length === 0) {
        return bot.sendMessage(chatId, '⚠️ Invalid selection. Please choose numbers matching your last search result.');
      }

      const selectedDocIds = indices.map(idx => lastSearchResults[idx]);

      const expiresAt = new Date();
      expiresAt.setHours(expiresAt.getHours() + 24);

      const payload = {
        userId: user._id,
        documentIds: selectedDocIds,
        displayName: user.displayName,
        expiresAt
      };
      const token = jwt.sign(payload, jwtSecret);

      const shareLink = await db.createShareLink({
        userId: user._id,
        tokenHash: token,
        documentIds: selectedDocIds,
        expiresAt
      });

      const shareUrl = `${appBaseUrl}/share/${shareLink._id}`;

      // Generate QR Code Buffer
      const qrCodeBuffer = await QRCode.toBuffer(shareUrl, { width: 300 });

      bot.sendMessage(chatId, '🎨 Generating your secure QR code...');

      const textMessage = `🏥 *Secure Sharing Active*\n\n` +
        `Here is your temporary, read-only link containing only your ${selectedDocIds.length} selected record(s):\n` +
        `🌐 [View Shared Records](${shareUrl})\n\n` +
        `⏱️ *Expires in*: 24 hours (Dated: ${expiresAt.toLocaleDateString('en-IN')} ${expiresAt.toLocaleTimeString('en-IN')})\n` +
        `🔒 *Notice*: Anyone with the QR/link can view these files. This link will expire automatically.`;

      bot.sendPhoto(chatId, qrCodeBuffer, {
        caption: textMessage,
        parse_mode: 'Markdown'
      });

    } catch (err) {
      console.error('Error generating share QR code:', err);
      bot.sendMessage(chatId, '❌ Failed to generate the secure sharing QR code.');
    }
  });
}

function parseNaturalLanguageQuery(text) {
  const query = text.toLowerCase();
  const filters = {};
  
  // 1. Detect Category
  if (query.includes('prescription') || query.includes('rx')) {
    filters.documentType = 'Prescription';
  } else if (query.includes('lab') || query.includes('report') || query.includes('test') || query.includes('cbc') || query.includes('blood') || query.includes('mri') || query.includes('scan')) {
    filters.documentType = 'Lab Report';
  } else if (query.includes('pharmacy bill') || query.includes('medicine bill')) {
    filters.documentType = 'Pharmacy Bill';
  } else if (query.includes('hospital bill') || query.includes('admission bill')) {
    filters.documentType = 'Hospital Bill';
  } else if (query.includes('receipt') || query.includes('payment') || query.includes('bill')) {
    filters.documentType = { $in: ['Pharmacy Bill', 'Hospital Bill', 'Medical Receipt'] };
  } else if (query.includes('discharge') || query.includes('summary')) {
    filters.documentType = 'Discharge Summary';
  }

  // 2. Detect Date range
  const now = new Date();
  if (query.includes('last month')) {
    const startOfMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);
    const endOfMonth = new Date(now.getFullYear(), now.getMonth(), 0, 23, 59, 59, 999);
    filters.documentDate = { $gte: startOfMonth, $lte: endOfMonth };
  } else if (query.includes('this month')) {
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    filters.documentDate = { $gte: startOfMonth };
  } else if (query.includes('latest') || query.includes('recent')) {
    filters.limit = 1;
  } else {
    // Month detection e.g. "july"
    const months = [
      'january', 'february', 'march', 'april', 'may', 'june',
      'july', 'august', 'september', 'october', 'november', 'december'
    ];
    for (let i = 0; i < months.length; i++) {
      if (query.includes(months[i]) || query.includes(months[i].substring(0, 3))) {
        const startOfMonth = new Date(now.getFullYear(), i, 1);
        const endOfMonth = new Date(now.getFullYear(), i + 1, 0, 23, 59, 59, 999);
        filters.documentDate = { $gte: startOfMonth, $lte: endOfMonth };
        break;
      }
    }
  }

  // 3. Provider/Doctor Name detection
  const fromMatch = query.match(/from\s+([a-z0-9\s]+)/);
  if (fromMatch) {
    const provider = fromMatch[1].trim();
    if (provider && !['last', 'this', 'yesterday', 'month', 'week', 'year'].some(w => provider.includes(w))) {
      filters.providerName = new RegExp(provider, 'i');
    }
  }

  const docMatch = query.match(/(?:by|dr|dr\.)\s+([a-z0-9\s]+)/);
  if (docMatch) {
    const doc = docMatch[1].trim();
    if (doc) {
      filters.doctorName = new RegExp(doc, 'i');
    }
  }

  return filters;
}

module.exports = {
  initBot
};
