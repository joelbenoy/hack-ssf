const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');
const fs = require('fs');
const jwt = require('jsonwebtoken');
const mongoose = require('mongoose');

// Load environment variables
dotenv.config();

const app = express();

// Increase JSON limit to allow base64 uploads
app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

// Serve uploads statically
const uploadsDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}
app.use('/uploads', express.static(uploadsDir));

// Import db service layer and classification helpers
const db = require('./db');
const { classifyText } = require('./classifier');
const { extractTextFromImage, extractTextFromPDF } = require('./ocr');

// Root route so browser doesn't show "Cannot GET /"
app.get('/', (req, res) => {
  res.send('Backend API is running. Go to the frontend at http://localhost:5173 to use the app.');
});

// Basic health check route
app.get('/api/health', (req, res) => {
  res.status(200).json({ 
    status: 'ok', 
    dbConnected: db.isConnected(), 
    message: db.isConnected() ? 'Server is running normally' : 'Server running in mock/demo mode' 
  });
});

// Auth routes
const authRoutes = require('./routes/auth');
app.use('/api/auth', authRoutes);

// GET Documents
app.get('/api/documents', async (req, res) => {
  try {
    const docs = await db.findDocuments({});
    res.status(200).json(docs);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch documents' });
  }
});

// POST Direct Document Upload (base64)
app.post('/api/documents/upload', async (req, res) => {
  try {
    const { fileData, fileName, mimeType } = req.body;
    if (!fileData) {
      return res.status(400).json({ error: 'No file data provided' });
    }

    const base64Data = fileData.replace(/^data:image\/\w+;base64,/, "").replace(/^data:application\/pdf;base64,/, "");
    const dataBuffer = Buffer.from(base64Data, 'base64');

    const uniqueFileName = `${Date.now()}_${fileName}`;
    const filePath = path.join(__dirname, 'uploads', uniqueFileName);
    fs.writeFileSync(filePath, dataBuffer);

    const fileUrl = `${req.protocol}://${req.get('host')}/uploads/${uniqueFileName}`;

    let extractedText = '';
    try {
      if (mimeType === 'application/pdf') {
        extractedText = await extractTextFromPDF(filePath);
      } else {
        extractedText = await extractTextFromImage(filePath);
      }
    } catch (ocrErr) {
      console.warn('OCR failed, saving with empty text:', ocrErr);
      extractedText = 'Demo OCR scan failed on this image.';
    }

    const classification = classifyText(extractedText);

    // Get default demo user
    let user = await db.findUserByTelegramId(123456789);
    if (!user) {
      user = await db.createUser({
        telegramUserId: 123456789,
        displayName: 'Demo Patient'
      });
    }

    const doc = await db.createDocument({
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
      status: classification.confidence >= 0.75 ? 'accepted' : 'needs_confirmation'
    });

    res.status(200).json({ success: true, document: doc });
  } catch (error) {
    console.error('Error uploading file:', error);
    res.status(500).json({ error: 'Failed to upload and process file' });
  }
});

// PUT Update Document status / category
app.put('/api/documents/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { status, documentType } = req.body;

    const doc = await db.updateDocumentById(id, { status, documentType });
    if (!doc) return res.status(404).json({ error: 'Document not found' });
    res.status(200).json(doc);
  } catch (err) {
    res.status(500).json({ error: 'Failed to update document' });
  }
});

// DELETE Document
app.delete('/api/documents/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const doc = await db.findDocumentById(id);
    if (!doc) return res.status(404).json({ error: 'Document not found' });
    
    if (doc.filePath && fs.existsSync(doc.filePath)) {
      try {
        fs.unlinkSync(doc.filePath);
      } catch (err) {
        console.warn('Could not delete local file:', err.message);
      }
    }
    
    await db.deleteDocumentById(id);
    res.status(200).json({ success: true });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete document' });
  }
});

// POST Share (Generate temporary QR Token)
app.post('/api/share', async (req, res) => {
  try {
    const { documentIds, expiresHours = 24 } = req.body;
    if (!documentIds || documentIds.length === 0) {
      return res.status(400).json({ error: 'No documents selected for sharing' });
    }

    const expiresAt = new Date();
    expiresAt.setHours(expiresAt.getHours() + parseInt(expiresHours));

    const jwtSecret = process.env.JWT_SECRET || 'fallback-secret';
    const token = jwt.sign({ documentIds, expiresAt }, jwtSecret);

    let user = await db.findUserByTelegramId(123456789);
    if (!user) {
      user = await db.createUser({ telegramUserId: 123456789, displayName: 'Demo Patient' });
    }

    const shareRecord = await db.createShareLink({
      userId: user._id,
      tokenHash: token,
      documentIds,
      expiresAt
    });

    res.status(200).json({ 
      success: true, 
      shareId: shareRecord._id, 
      token, 
      expiresAt 
    });
  } catch (err) {
    console.error('Error sharing records:', err);
    res.status(500).json({ error: 'Failed to generate share link' });
  }
});

// GET Share link details (Public read-only check)
app.get('/api/share/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const shareRecord = await db.findShareLinkById(id);

    if (!shareRecord) {
      return res.status(404).json({ error: 'Share link not found' });
    }

    // Check expiry
    if (new Date() > new Date(shareRecord.expiresAt)) {
      return res.status(410).json({ error: 'This sharing link has expired (24h limit reached)' });
    }

    // Fetch shared documents
    const docs = await db.findDocuments({ _id: { $in: shareRecord.documentIds } });
    const patientName = shareRecord.userId ? shareRecord.userId.displayName : 'Demo Patient';

    res.status(200).json({
      patientName,
      expiresAt: shareRecord.expiresAt,
      documents: docs
    });
  } catch (err) {
    console.error('Error fetching share records:', err);
    res.status(500).json({ error: 'Failed to access shared records' });
  }
});

// ---------- PATIENT JSON API & DOWNLOADS ----------
const archiver = require('archiver');

app.get('/api/patient/:pid', async (req, res) => {
  try {
    const { pid } = req.params;
    const allDocs = await db.findDocuments({});
    
    // Filter docs matching pid (or end of user ID/Telegram ID)
    const matchingDocs = allDocs.filter(d => {
      const uIdStr = String(d.userId || '');
      return uIdStr.endsWith(pid) || uIdStr === pid;
    });

    const docsToReturn = matchingDocs.length > 0 ? matchingDocs : allDocs;

    const files = docsToReturn.map(d => {
      const fileName = path.basename(d.filePath || d.fileUrl || 'file.jpg');
      return {
        id: d._id,
        name: fileName,
        documentType: d.documentType,
        providerName: d.providerName,
        doctorName: d.doctorName,
        amount: d.amount,
        date: d.documentDate,
        fileUrl: d.fileUrl,
        download_url: `/download/${pid}/${fileName}`
      };
    });

    res.status(200).json({
      pid,
      count: files.length,
      files
    });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch patient records' });
  }
});

app.get('/download/:pid/:filename', (req, res) => {
  const { filename } = req.params;
  const targetFile = path.join(__dirname, 'uploads', path.basename(filename));
  if (fs.existsSync(targetFile)) {
    return res.download(targetFile);
  }
  res.status(404).send('File not found');
});

app.get('/zip/:pid', async (req, res) => {
  try {
    const { pid } = req.params;
    const allDocs = await db.findDocuments({});
    const matchingDocs = allDocs.filter(d => {
      const uIdStr = String(d.userId || '');
      return uIdStr.endsWith(pid) || uIdStr === pid;
    });
    const docsToZip = matchingDocs.length > 0 ? matchingDocs : allDocs;

    res.attachment(`${pid}_reports.zip`);
    const archive = archiver('zip', { zlib: { level: 9 } });
    archive.pipe(res);

    docsToZip.forEach(doc => {
      if (doc.filePath && fs.existsSync(doc.filePath)) {
        archive.file(doc.filePath, { name: path.basename(doc.filePath) });
      }
    });

    await archive.finalize();
  } catch (err) {
    res.status(500).send('Failed to generate ZIP');
  }
});

// Start Server & Connect to Database
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/hackathon';

const startBotSafely = () => {
  try {
    const { initBot } = require('./bot');
    initBot();
  } catch (botErr) {
    console.warn('Telegram bot initialization skipped or failed:', botErr.message);
  }
};

mongoose.connect(MONGO_URI)
  .then(() => {
    console.log('Connected to MongoDB successfully');
    startBotSafely();
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error('MongoDB connection error:', err.message);
    console.log('⚠️ MongoDB is not available. Starting server in Mock/Demo database mode...');
    startBotSafely();
    app.listen(PORT, () => {
      console.log(`Server is running in mock-database mode on port ${PORT}`);
    });
  });
