const TelegramBot = require('node-telegram-bot-api');
const supabase = require('../config/supabase');
require('dotenv').config();

const botToken = process.env.TELEGRAM_BOT_TOKEN;
let bot = null;

if (botToken && botToken !== 'your_telegram_bot_token_here') {
  // We turn on polling so the bot can actively listen for messages
  bot = new TelegramBot(botToken, { polling: true });
  console.log('Telegram Bot initialized with polling enabled');
} else {
  console.warn('TELEGRAM_BOT_TOKEN is not configured in .env. Bot features disabled.');
}

// Helper function to process and upload a file to Supabase
const processAndUploadFile = async (fileId, telegramId, fileName, category = 'Document') => {
  try {
    // 1. Get the direct download URL from Telegram API
    const fileLink = await bot.getFileLink(fileId);
    
    // 2. Download the file into memory
    const response = await fetch(fileLink);
    if (!response.ok) throw new Error(`Failed to fetch file from Telegram: ${response.statusText}`);
    
    const arrayBuffer = await response.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    
    // Create a unique filename for Supabase Storage
    const ext = fileName.split('.').pop() || 'file';
    const uniqueFileName = `${telegramId}/${Date.now()}_${fileId}.${ext}`;
    
    // 3. Upload to Supabase Storage (bucket: medical_records)
    const { data: storageData, error: storageError } = await supabase.storage
      .from('medical_records')
      .upload(uniqueFileName, buffer, {
        contentType: response.headers.get('content-type') || 'application/octet-stream',
        upsert: true
      });
      
    if (storageError) {
      throw new Error(`Supabase Storage Error: ${storageError.message}`);
    }
    
    // 4. Get the public URL of the uploaded file
    const { data: publicUrlData } = supabase.storage
      .from('medical_records')
      .getPublicUrl(uniqueFileName);
      
    const fileUrl = publicUrlData.publicUrl;
    
    // 5. Insert a record into the 'records' table
    const { error: dbError } = await supabase
      .from('records')
      .insert([
        {
          telegram_id: telegramId.toString(),
          name: fileName,
          category: category,
          provider: 'Uploaded via Telegram',
          file_url: fileUrl,
          summary: 'User uploaded document via Telegram bot.'
        }
      ]);
      
    if (dbError) {
      throw new Error(`Database Insert Error: ${dbError.message}`);
    }
    
    return true;
  } catch (error) {
    console.error('Error processing file:', error);
    return false;
  }
};

if (bot) {
  // Listen for photos
  bot.on('photo', async (msg) => {
    const chatId = msg.chat.id;
    // Telegram sends multiple sizes, get the largest one
    const photo = msg.photo[msg.photo.length - 1];
    const fileId = photo.file_id;
    
    bot.sendMessage(chatId, 'Processing your photo...');
    
    const success = await processAndUploadFile(fileId, chatId, 'Photo_Report.jpg', 'Scan');
    
    if (success) {
      bot.sendMessage(chatId, '✅ Report saved! You can now see it in your dashboard.');
    } else {
      bot.sendMessage(chatId, '❌ Failed to save report. Please try again later.');
    }
  });

  // Listen for documents (PDFs, docs)
  bot.on('document', async (msg) => {
    const chatId = msg.chat.id;
    const document = msg.document;
    const fileId = document.file_id;
    const fileName = document.file_name || 'Document.pdf';
    
    bot.sendMessage(chatId, 'Processing your document...');
    
    // Determine category based on filename loosely if possible, else default to 'Document'
    let category = 'Document';
    if (fileName.toLowerCase().includes('report') || fileName.toLowerCase().includes('lab')) category = 'Lab Report';
    if (fileName.toLowerCase().includes('prescription') || fileName.toLowerCase().includes('rx')) category = 'Prescription';
    if (fileName.toLowerCase().includes('bill') || fileName.toLowerCase().includes('receipt')) category = 'Hospital Bill';
    
    const success = await processAndUploadFile(fileId, chatId, fileName, category);
    
    if (success) {
      bot.sendMessage(chatId, '✅ Document saved! You can now see it in your dashboard.');
    } else {
      bot.sendMessage(chatId, '❌ Failed to save document. Please try again later.');
    }
  });
}

module.exports = bot;
