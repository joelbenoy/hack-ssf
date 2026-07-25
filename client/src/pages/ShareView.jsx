import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { FiDownload, FiFileText, FiAlertCircle, FiClock, FiActivity, FiArchive, FiImage, FiShield } from 'react-icons/fi';
import { fetchSharedRecords } from '../services/api';

const categoryConfig = {
  'Prescription': { icon: FiFileText, color: 'text-blue-600', bg: 'bg-blue-50', border: 'border-blue-100' },
  'Lab Report': { icon: FiActivity, color: 'text-teal-600', bg: 'bg-teal-50', border: 'border-teal-100' },
  'Hospital Bill': { icon: FiArchive, color: 'text-indigo-600', bg: 'bg-indigo-50', border: 'border-indigo-100' },
  'Pharmacy Bill': { icon: FiArchive, color: 'text-purple-600', bg: 'bg-purple-50', border: 'border-purple-100' },
  'Insurance': { icon: FiShield, color: 'text-emerald-600', bg: 'bg-emerald-50', border: 'border-emerald-100' },
  'Scan': { icon: FiImage, color: 'text-rose-600', bg: 'bg-rose-50', border: 'border-rose-100' }
};

const ShareView = () => {
  const { token } = useParams();
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [timeLeft, setTimeLeft] = useState('');

  useEffect(() => {
    const getRecords = async () => {
      setIsLoading(true);
      try {
        const res = await fetchSharedRecords(token);
        setData(res);
        setError(null);
      } catch (err) {
        console.error(err);
        setError(err.response?.data?.error || 'Failed to access shared medical records. Link may have expired.');
      } finally {
        setIsLoading(false);
      }
    };
    getRecords();
  }, [token]);

  // Expiry Timer Countdown
  useEffect(() => {
    if (!data || !data.expiresAt) return;

    const interval = setInterval(() => {
      const difference = new Date(data.expiresAt) - new Date();
      if (difference <= 0) {
        setTimeLeft('Expired');
        setError('This shared link has expired.');
        clearInterval(interval);
        return;
      }

      const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((difference / (1000 * 60)) % 60);
      const seconds = Math.floor((difference / 1000) % 60);

      setTimeLeft(`${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`);
    }, 1000);

    return () => clearInterval(interval);
  }, [data]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-slate-500 font-medium">Accessing secure medical vault...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6 font-sans">
        <div className="bg-white max-w-md w-full rounded-3xl p-8 border border-slate-200 shadow-xl text-center space-y-6">
          <div className="w-16 h-16 rounded-2xl bg-red-50 text-red-500 flex items-center justify-center mx-auto border border-red-100">
            <FiAlertCircle className="text-3xl" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight mb-2">Access Denied</h1>
            <p className="text-slate-500 text-sm leading-relaxed">{error}</p>
          </div>
          <div className="text-xs text-slate-400 font-medium border-t border-slate-100 pt-6">
            Temporary secure link powered by MediVault.
          </div>
        </div>
      </div>
    );
  }

  const { patientName, documents } = data;

  return (
    <div className="min-h-screen bg-slate-50 font-sans selection:bg-blue-200">
      
      {/* Header Banner */}
      <header className="bg-white border-b border-slate-200 shadow-sm sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-teal-500 flex items-center justify-center text-white text-xl font-bold shadow-md shadow-blue-500/20">
              M
            </div>
            <div>
              <h1 className="font-bold text-lg text-slate-800 tracking-tight">MediVault Portal</h1>
              <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Secure Clinician Viewer</p>
            </div>
          </div>

          <div className="flex items-center gap-4 bg-slate-50 px-4 py-2 rounded-xl border border-slate-200">
            <div className="flex items-center gap-2 text-slate-500 text-sm font-semibold">
              <FiClock className="text-blue-500" /> Link Expires In:
            </div>
            <span className="font-mono text-blue-600 font-bold tracking-wider text-sm">{timeLeft}</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        
        {/* Intro Banner */}
        <div className="bg-gradient-to-r from-blue-600 to-teal-500 rounded-3xl p-6 sm:p-8 text-white shadow-xl shadow-blue-500/10 mb-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <span className="text-[10px] uppercase font-bold tracking-wider px-3 py-1 bg-white/20 rounded-full">
              Read-Only Access Granted
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold mt-3 tracking-tight">Shared Records of {patientName}</h2>
            <p className="text-white/85 text-sm mt-1">This temporary view contains medical documents authorized directly by the patient.</p>
          </div>
        </div>

        {/* Documents Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {documents.map((doc) => {
            const config = categoryConfig[doc.documentType] || categoryConfig['Prescription'];
            const Icon = config.icon;
            const docDateFormatted = doc.documentDate
              ? new Date(doc.documentDate).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })
              : 'Unknown Date';

            const isImage = doc.fileUrl && (
              doc.fileUrl.endsWith('.jpg') || 
              doc.fileUrl.endsWith('.jpeg') || 
              doc.fileUrl.endsWith('.png') || 
              doc.fileType?.startsWith('image/')
            );

            return (
              <div key={doc._id} className="bg-white rounded-3xl border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col">
                
                {/* Visual Image Preview */}
                {isImage ? (
                  <div className="w-full aspect-[4/3] bg-slate-100 border-b border-slate-200 overflow-hidden relative group">
                    <img src={doc.fileUrl} alt={doc.documentType} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute inset-0 bg-slate-900/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <a href={doc.fileUrl} target="_blank" rel="noopener noreferrer" className="bg-white text-slate-800 font-semibold px-4 py-2 rounded-xl shadow-lg hover:scale-105 transition-transform">
                        Open Image
                      </a>
                    </div>
                  </div>
                ) : (
                  <div className="w-full aspect-[4/3] bg-slate-50 border-b border-slate-200 flex flex-col items-center justify-center p-6 relative group">
                    <FiFileText className="text-5xl text-slate-300 mb-2" />
                    <span className="text-xs text-slate-400 font-bold uppercase tracking-wider">{doc.fileType === 'application/pdf' ? 'PDF Document' : 'Document'}</span>
                    <div className="absolute inset-0 bg-slate-900/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <a href={doc.fileUrl} target="_blank" rel="noopener noreferrer" className="bg-white text-slate-800 font-semibold px-4 py-2 rounded-xl shadow-lg hover:scale-105 transition-transform">
                        View Document
                      </a>
                    </div>
                  </div>
                )}

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div className="space-y-4">
                    <div className="flex justify-between items-start">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${config.bg} ${config.color} border ${config.border}`}>
                        <Icon className="text-lg" />
                      </div>
                      <span className={`text-[10px] uppercase font-bold tracking-wider px-2.5 py-1 rounded-full ${config.bg} ${config.color}`}>
                        {doc.documentType}
                      </span>
                    </div>

                    <div>
                      <h3 className="font-extrabold text-slate-800 text-lg tracking-tight truncate">
                        {doc.doctorName ? `Dr. ${doc.doctorName}` : (doc.amount ? `Amount: ₹${doc.amount}` : doc.documentType)}
                      </h3>
                      <p className="text-sm font-semibold text-slate-500 mt-0.5 truncate">{doc.providerName}</p>
                    </div>

                    <div className="flex items-center justify-between border-t border-slate-100 pt-4">
                      <span className="text-xs font-semibold text-slate-400 bg-slate-50 px-2 py-1 rounded-md border border-slate-200">
                        {docDateFormatted}
                      </span>
                    </div>

                    {doc.summary && (
                      <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 text-xs text-slate-500 leading-relaxed font-medium">
                        {doc.summary}
                      </div>
                    )}
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-100">
                    <a 
                      href={doc.fileUrl} 
                      download 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="w-full flex items-center justify-center gap-2 bg-blue-50 border border-blue-100 hover:bg-blue-100 text-blue-600 font-bold py-3 rounded-2xl transition-colors shadow-sm"
                    >
                      <FiDownload /> Download Original
                    </a>
                  </div>
                </div>

              </div>
            );
          })}
        </div>

        {/* Footer Note */}
        <div className="text-center mt-16 text-slate-400 text-xs font-medium space-y-2 border-t border-slate-200 pt-8">
          <p>🔒 End-to-end data secure transmission. No data stored locally on your device.</p>
          <p>Links are signed and expire automatically after the period designated by the patient.</p>
        </div>

      </main>

    </div>
  );
};

export default ShareView;
