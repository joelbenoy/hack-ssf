import React from 'react';
import { FiX, FiZoomIn, FiZoomOut, FiMaximize, FiPrinter, FiDownload } from 'react-icons/fi';

const DocumentViewer = ({ record, onClose, allowDownload }) => {
  if (!record) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-900/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl w-full max-w-5xl h-[90vh] flex flex-col shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-slate-200 bg-slate-50">
          <div>
            <h3 className="font-bold text-slate-800 text-lg">{record.title}</h3>
            <p className="text-xs text-slate-500 font-medium">Read-Only Preview • Page 1 of 1</p>
          </div>
          
          <div className="flex items-center gap-2">
            <div className="hidden sm:flex items-center gap-1 bg-white border border-slate-200 rounded-lg p-1 mr-2">
              <button className="p-1.5 text-slate-500 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-colors" title="Zoom Out"><FiZoomOut /></button>
              <span className="text-xs font-bold text-slate-700 w-10 text-center">100%</span>
              <button className="p-1.5 text-slate-500 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-colors" title="Zoom In"><FiZoomIn /></button>
            </div>
            
            <button className="p-2 text-slate-500 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-colors hidden sm:block" title="Fullscreen"><FiMaximize /></button>
            <button className="p-2 text-slate-500 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-colors hidden sm:block" title="Print"><FiPrinter /></button>
            {allowDownload && (
              <button className="p-2 text-slate-500 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-colors hidden sm:block" title="Download"><FiDownload /></button>
            )}
            
            <div className="w-px h-6 bg-slate-300 mx-1 hidden sm:block"></div>
            
            <button 
              onClick={onClose}
              className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-colors" 
              title="Close"
            >
              <FiX className="text-2xl" />
            </button>
          </div>
        </div>
        
        {/* Viewer Content (Mock) */}
        <div className="flex-1 bg-slate-100 overflow-auto p-4 sm:p-8 flex justify-center">
          <div className="bg-white w-full max-w-3xl aspect-[1/1.4] shadow-md border border-slate-200 p-12 flex flex-col items-center justify-center text-center">
            <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center text-slate-300 mb-6 border border-slate-100">
              <FiFileText className="text-3xl" />
            </div>
            <h2 className="text-2xl font-bold text-slate-300 mb-2">Secure Document Preview</h2>
            <p className="text-slate-400 font-medium max-w-sm">
              This is a read-only preview of {record.title}. Any modifications to this document are strictly prohibited.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};

// Fix mock icon
import { FiFileText } from 'react-icons/fi';

export default DocumentViewer;
