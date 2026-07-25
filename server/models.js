const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  telegramUserId: { type: Number, unique: true, required: true },
  telegramUsername: { type: String },
  displayName: { type: String },
  createdAt: { type: Date, default: Date.now }
});

const DocumentSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  fileUrl: { type: String, required: true },
  filePath: { type: String },
  fileType: { type: String, required: true },
  documentType: { type: String, required: true },
  documentDate: { type: Date },
  providerName: { type: String },
  doctorName: { type: String },
  amount: { type: Number },
  summary: { type: String },
  extractedText: { type: String },
  confidence: { type: Number, required: true },
  status: { type: String, enum: ['quarantined', 'accepted', 'needs_confirmation', 'rejected'], required: true },
  createdAt: { type: Date, default: Date.now }
});

const ShareLinkSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  tokenHash: { type: String, unique: true, required: true },
  documentIds: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Document' }],
  expiresAt: { type: Date, required: true },
  createdAt: { type: Date, default: Date.now },
  revokedAt: { type: Date }
});

module.exports = {
  User: mongoose.model('User', UserSchema),
  Document: mongoose.model('Document', DocumentSchema),
  ShareLink: mongoose.model('ShareLink', ShareLinkSchema)
};
