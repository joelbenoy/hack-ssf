import React from 'react';
import { FiX, FiDownload, FiShare2, FiFileText } from 'react-icons/fi';

const RecordPreviewDrawer = ({ record, isOpen, onClose }) => {
  if (!isOpen || !record) return null;

  return (
    <>
      {/* Overlay */}
      <div 
        className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-40 transition-opacity"
        onClick={onClose}
      ></div>

      {/* Drawer */}
      <div className="fixed inset-y-0 right-0 z-50 w-full md:w-[480px] bg-white shadow-2xl flex flex-col transform transition-transform duration-300 animate-in slide-in-from-right">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
          <h2 className="text-lg font-bold text-slate-800">Document Preview</h2>
          <button 
            onClick={onClose}
            className="p-2 rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
          >
            <FiX className="text-xl" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {/* Document Visual Preview */}
          <div className="w-full aspect-[1/1.4] bg-slate-100 rounded-xl border border-slate-200 mb-6 flex flex-col items-center justify-center relative overflow-hidden group">
            {record.fileUrl && (record.fileUrl.endsWith('.jpg') || record.fileUrl.endsWith('.jpeg') || record.fileUrl.endsWith('.png') || (record.raw && record.raw.fileType && record.raw.fileType.startsWith('image/'))) ? (
              <img src={record.fileUrl} alt={record.name} className="w-full h-full object-contain" />
            ) : (
              <>
                <div className="absolute inset-0 bg-gradient-to-br from-white/40 to-transparent"></div>
                <FiFileText className="text-6xl text-slate-300 mb-4" />
                <div className="w-3/4 h-2 bg-slate-200 rounded-full mb-3"></div>
                <div className="w-full h-2 bg-slate-200 rounded-full mb-3"></div>
                <div className="w-5/6 h-2 bg-slate-200 rounded-full mb-3"></div>
                <div className="w-2/3 h-2 bg-slate-200 rounded-full"></div>
              </>
            )}
            
            <div className="absolute inset-0 bg-slate-900/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-sm">
              <a href={record.fileUrl} target="_blank" rel="noopener noreferrer" className="bg-white text-slate-800 font-semibold px-4 py-2 rounded-lg shadow-lg hover:scale-105 transition-transform">
                View Full Page
              </a>
            </div>
          </div>

          {/* Metadata */}
          <div className="space-y-5">
            <div>
              <h3 className="text-2xl font-bold text-slate-900 mb-1">{record.name}</h3>
              <span className="inline-block px-2.5 py-1 bg-blue-50 text-blue-700 text-xs font-bold uppercase tracking-wider rounded-md">
                {record.category}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                <span className="block text-xs font-semibold text-slate-400 mb-1">Provider</span>
                <span className="font-medium text-slate-800">{record.provider}</span>
              </div>
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                <span className="block text-xs font-semibold text-slate-400 mb-1">Upload Date</span>
                <span className="font-medium text-slate-800">{record.date}</span>
              </div>
            </div>

            <div>
              <span className="block text-xs font-semibold text-slate-400 mb-2">Summary</span>
              <p className="text-slate-600 text-sm leading-relaxed bg-white border border-slate-100 p-4 rounded-xl shadow-sm">
                {record.summary}
              </p>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="border-t border-slate-100 p-6 bg-slate-50 flex gap-3">
          <button className="flex-1 flex items-center justify-center gap-2 bg-white border border-slate-200 text-slate-700 font-semibold py-3 px-4 rounded-xl hover:bg-slate-50 hover:text-blue-600 transition-colors shadow-sm">
            <FiDownload />
            Download
          </button>
          <button className="flex-1 flex items-center justify-center gap-2 bg-blue-600 text-white font-semibold py-3 px-4 rounded-xl hover:bg-blue-700 transition-colors shadow-sm shadow-blue-500/30">
            <FiShare2 />
            Share Securely
          </button>
        </div>
      </div>
    </>
  );
};

export default RecordPreviewDrawer;
