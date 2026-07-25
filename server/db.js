const mongoose = require('mongoose');
const { User, Document, ShareLink } = require('./models');

// Mock data store shared across bot and REST APIs
const mockUsers = [
  { _id: '64be20300000000000000001', telegramUserId: 123456789, displayName: 'Demo Patient' }
];

const mockDocuments = [
  { 
    _id: '64be20300000000000000002', 
    userId: '64be20300000000000000001', 
    fileUrl: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=800&q=80', 
    fileType: 'image/jpeg', 
    documentType: 'Prescription', 
    documentDate: new Date('2026-07-20'), 
    providerName: 'Apollo Hospital', 
    doctorName: 'Rahul Sharma', 
    amount: null, 
    summary: 'Antibiotics and painkillers prescribed for 5 days.', 
    confidence: 0.95, 
    status: 'accepted', 
    createdAt: new Date('2026-07-20') 
  },
  { 
    _id: '64be20300000000000000003', 
    userId: '64be20300000000000000001', 
    fileUrl: 'https://images.unsplash.com/photo-1579684389782-64d84b5e905d?auto=format&fit=crop&w=800&q=80', 
    fileType: 'image/jpeg', 
    documentType: 'Lab Report', 
    documentDate: new Date('2026-07-18'), 
    providerName: 'Aster Labs', 
    doctorName: null, 
    amount: null, 
    summary: 'Complete Blood Count shows normal hemoglobin levels.', 
    confidence: 0.88, 
    status: 'accepted', 
    createdAt: new Date('2026-07-18') 
  },
  { 
    _id: '64be20300000000000000004', 
    userId: '64be20300000000000000001', 
    fileUrl: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=800&q=80', 
    fileType: 'image/jpeg', 
    documentType: 'Pharmacy Bill', 
    documentDate: new Date('2026-07-12'), 
    providerName: 'Apollo Pharmacy', 
    doctorName: null, 
    amount: 840, 
    summary: 'Payment receipt for prescribed medicines.', 
    confidence: 0.91, 
    status: 'accepted', 
    createdAt: new Date('2026-07-12') 
  },
  { 
    _id: '64be20300000000000000005', 
    userId: '64be20300000000000000001', 
    fileUrl: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=800&q=80', 
    fileType: 'image/jpeg', 
    documentType: 'Hospital Bill', 
    documentDate: new Date('2026-07-05'), 
    providerName: 'City Hospital', 
    doctorName: null, 
    amount: 4500, 
    summary: 'Outpatient room charges and doctor visiting fees.', 
    confidence: 0.79, 
    status: 'accepted', 
    createdAt: new Date('2026-07-05') 
  }
];

const mockShareLinks = [];

function isConnected() {
  return mongoose.connection.readyState === 1;
}

// User helper methods
async function findUserByTelegramId(telegramUserId) {
  if (isConnected()) {
    return await User.findOne({ telegramUserId });
  } else {
    return mockUsers.find(u => u.telegramUserId === telegramUserId) || null;
  }
}

async function createUser(userData) {
  if (isConnected()) {
    return await User.create(userData);
  } else {
    const newUser = {
      _id: `mock-user-${Date.now()}`,
      createdAt: new Date(),
      ...userData
    };
    mockUsers.push(newUser);
    return newUser;
  }
}

// Document helper methods
async function findDocuments(filter) {
  if (isConnected()) {
    // Separate out limits
    const limit = filter.limit;
    const cleanFilter = { ...filter };
    delete cleanFilter.limit;

    let query = Document.find(cleanFilter).sort({ documentDate: -1, createdAt: -1 });
    if (limit) {
      query = query.limit(limit);
    }
    return await query;
  } else {
    // Basic filter matching for local fallback
    let results = mockDocuments.filter(doc => {
      // Filter by userId
      if (filter.userId && doc.userId.toString() !== filter.userId.toString()) return false;
      // Filter by status
      if (filter.status && doc.status !== filter.status) return false;
      // Filter by documentType
      if (filter.documentType) {
        if (filter.documentType.$in) {
          if (!filter.documentType.$in.includes(doc.documentType)) return false;
        } else if (doc.documentType !== filter.documentType) {
          return false;
        }
      }
      // Filter by documentDate
      if (filter.documentDate) {
        if (filter.documentDate.$gte && new Date(doc.documentDate) < filter.documentDate.$gte) return false;
        if (filter.documentDate.$lte && new Date(doc.documentDate) > filter.documentDate.$lte) return false;
      }
      // Filter by providerName
      if (filter.providerName && !filter.providerName.test(doc.providerName)) return false;
      // Filter by doctorName
      if (filter.doctorName && !filter.doctorName.test(doc.doctorName)) return false;

      return true;
    });

    results.sort((a, b) => new Date(b.documentDate) - new Date(a.documentDate));

    if (filter.limit) {
      results = results.slice(0, filter.limit);
    }
    return results;
  }
}

async function findDocumentById(id) {
  if (isConnected()) {
    return await Document.findById(id);
  } else {
    return mockDocuments.find(d => d._id.toString() === id.toString()) || null;
  }
}

async function createDocument(docData) {
  if (isConnected()) {
    return await Document.create(docData);
  } else {
    const newDoc = {
      _id: `mock-doc-${Date.now()}`,
      createdAt: new Date(),
      ...docData
    };
    mockDocuments.push(newDoc);
    return newDoc;
  }
}

async function updateDocumentById(id, updateData) {
  if (isConnected()) {
    return await Document.findByIdAndUpdate(id, updateData, { new: true });
  } else {
    const doc = mockDocuments.find(d => d._id.toString() === id.toString());
    if (doc) {
      Object.assign(doc, updateData);
    }
    return doc;
  }
}

async function deleteDocumentById(id) {
  if (isConnected()) {
    return await Document.findByIdAndDelete(id);
  } else {
    const idx = mockDocuments.findIndex(d => d._id.toString() === id.toString());
    if (idx !== -1) {
      return mockDocuments.splice(idx, 1)[0];
    }
    return null;
  }
}

// ShareLink helper methods
async function createShareLink(shareData) {
  if (isConnected()) {
    return await ShareLink.create(shareData);
  } else {
    const newShare = {
      _id: `mock-share-${Date.now()}`,
      createdAt: new Date(),
      ...shareData
    };
    mockShareLinks.push(newShare);
    return newShare;
  }
}

async function findShareLinkById(id) {
  if (isConnected()) {
    return await ShareLink.findById(id).populate('userId');
  } else {
    const share = mockShareLinks.find(s => s._id.toString() === id.toString());
    if (share) {
      const user = mockUsers.find(u => u._id.toString() === share.userId.toString());
      return {
        _id: share._id,
        userId: user || { displayName: 'Demo Patient' },
        documentIds: share.documentIds,
        expiresAt: share.expiresAt,
        createdAt: share.createdAt
      };
    }
    return null;
  }
}

module.exports = {
  isConnected,
  findUserByTelegramId,
  createUser,
  findDocuments,
  findDocumentById,
  createDocument,
  updateDocumentById,
  deleteDocumentById,
  createShareLink,
  findShareLinkById,
  mockDocuments,
  mockUsers,
  mockShareLinks
};
