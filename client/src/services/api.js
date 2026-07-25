import axios from 'axios';

// Get current configured backend URL (supports local Express or Colab ngrok URL)
export const getApiBaseUrl = () => {
  const customUrl = localStorage.getItem('colab_backend_url');
  if (customUrl) {
    const trimmed = customUrl.trim().replace(/\/+$/, '');
    return trimmed.endsWith('/api') ? trimmed : `${trimmed}/api`;
  }
  return import.meta.env.VITE_API_BASE_URL || 'https://vocation-crowbar-deflate.ngrok-free.dev/api';
};

export const getRawBaseUrl = () => {
  return getApiBaseUrl().replace(/\/api$/, '');
};

const api = axios.create({
  headers: {
    'Content-Type': 'application/json',
    'ngrok-skip-browser-warning': 'true',
  },
});

api.interceptors.request.use((config) => {
  config.baseURL = getApiBaseUrl();
  config.headers['ngrok-skip-browser-warning'] = 'true';
  return config;
});

// Utility to normalize Colab / Flask API file records for React UI
export const normalizeColabFile = (pid, file) => {
  const rawBase = getRawBaseUrl();
  const filename = file.name || 'file.jpg';
  const lowerName = filename.toLowerCase();

  let documentType = 'Lab Report';
  let providerName = 'Telegram Upload';

  if (lowerName.includes('rx') || lowerName.includes('presc')) {
    documentType = 'Prescription';
    providerName = 'Apollo Hospital';
  } else if (lowerName.includes('pharm') || lowerName.includes('med')) {
    documentType = 'Pharmacy Bill';
    providerName = 'Apollo Pharmacy';
  } else if (lowerName.includes('bill') || lowerName.includes('inv')) {
    documentType = 'Hospital Bill';
    providerName = 'City Hospital';
  } else if (lowerName.includes('lab') || lowerName.includes('cbc') || lowerName.includes('blood')) {
    documentType = 'Lab Report';
    providerName = 'Aster Labs';
  }

  const downloadUrl = file.download_url
    ? (file.download_url.startsWith('http') ? file.download_url : `${rawBase}${file.download_url}`)
    : file.fileUrl || `${rawBase}/uploads/${filename}`;

  return {
    _id: file.id || filename,
    userId: pid,
    fileUrl: downloadUrl,
    filePath: downloadUrl,
    fileType: filename.endsWith('.pdf') ? 'application/pdf' : 'image/jpeg',
    documentType: file.documentType || documentType,
    documentDate: file.date || new Date().toISOString(),
    providerName: file.providerName || providerName,
    doctorName: file.doctorName || null,
    amount: file.amount || null,
    summary: `Medical document uploaded via Telegram (Patient ID: ${pid}).`,
    status: 'accepted',
    createdAt: file.date || new Date().toISOString()
  };
};

export const fetchDocuments = async () => {
  const activePid = localStorage.getItem('active_patient_id') || '571634';
  try {
    const res = await api.get(`/patient/${activePid}`);
    if (res.data && res.data.files) {
      return res.data.files.map(f => normalizeColabFile(activePid, f));
    }
  } catch (err) {
    console.warn('Patient API endpoint not available, trying standard /documents:', err);
  }
  const response = await api.get('/documents');
  return response.data;
};

export const uploadDocument = async (fileData, fileName, mimeType) => {
  const response = await api.post('/documents/upload', { fileData, fileName, mimeType });
  return response.data;
};

export const updateDocument = async (id, status, documentType) => {
  const response = await api.put(`/documents/${id}`, { status, documentType });
  return response.data;
};

export const deleteDocument = async (id) => {
  const response = await api.delete(`/documents/${id}`);
  return response.data;
};

export const shareDocuments = async (documentIds) => {
  const response = await api.post('/share', { documentIds });
  return response.data;
};

export const fetchSharedRecords = async (shareId) => {
  try {
    const response = await api.get(`/share/${shareId}`);
    return response.data;
  } catch (err) {
    // If shareId is a 6-digit Patient ID (Colab integration fallback)
    if (shareId && shareId.length <= 8) {
      const res = await api.get(`/patient/${shareId}`);
      if (res.data && res.data.files) {
        return {
          patientName: `Patient #${shareId}`,
          expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
          documents: res.data.files.map(f => normalizeColabFile(shareId, f))
        };
      }
    }
    throw err;
  }
};

export const fetchPatientRecords = async (pid) => {
  const response = await api.get(`/patient/${pid}`);
  if (response.data && response.data.files) {
    return {
      ...response.data,
      normalizedFiles: response.data.files.map(f => normalizeColabFile(pid, f))
    };
  }
  return response.data;
};

export default api;
