import React from 'react';
import { FiFile, FiX, FiEye } from 'react-icons/fi';
import UploadProgress from './UploadProgress';

const UploadCard = ({ file, progress, onRemove, onPreview, categoryName }) => {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm animate-in fade-in zoom-in duration-300">
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 bg-blue-50 text-blue-500 rounded-xl flex items-center justify-center shrink-0">
          <FiFile className="text-xl" />
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="flex justify-between items-start mb-1">
            <h4 className="text-sm font-bold text-slate-800 truncate pr-4">{file.name}</h4>
            <div className="flex gap-1 shrink-0">
              {progress === 100 && (
                <button onClick={onPreview} className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors" title="Preview">
                  <FiEye />
                </button>
              )}
              <button onClick={onRemove} className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors" title="Remove">
                <FiX />
              </button>
            </div>
          </div>
          
          <div className="flex items-center gap-2 text-xs text-slate-500 font-medium">
            <span className="bg-slate-100 px-2 py-0.5 rounded-md text-slate-600">{categoryName || 'Document'}</span>
            <span>•</span>
            <span>2.4 MB</span>
            {progress === 100 && (
              <>
                <span>•</span>
                <span className="text-green-500 bg-green-50 px-2 py-0.5 rounded-md border border-green-100">Uploaded</span>
              </>
            )}
          </div>
          
          {progress < 100 && <UploadProgress progress={progress} />}
        </div>
      </div>
    </div>
  );
};

export default UploadCard;
