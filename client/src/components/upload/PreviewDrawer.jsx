import React from 'react';
import { FiFileText, FiDownload, FiRefreshCw } from 'react-icons/fi';
import ExtractedInfoCard from './ExtractedInfoCard';
import OCRStatusCard from './OCRStatusCard';

const PreviewDrawer = ({ file, ocrStatus }) => {
  if (!file) {
    return (
      <div className="w-full h-full min-h-[400px] border-2 border-dashed border-slate-200 rounded-[2rem] flex flex-col items-center justify-center text-slate-400 bg-slate-50/50">
        <FiFileText className="text-4xl mb-3 opacity-50" />
        <p>Select or upload a file to preview</p>
      </div>
    );
  }

  return (
    <div className="w-full h-full flex flex-col">
      {/* File Visual Mockup */}
      <div className="w-full aspect-[1/1.2] bg-slate-100 rounded-3xl border border-slate-200 mb-6 flex flex-col items-center justify-center p-8 relative overflow-hidden group">
        <div className="absolute inset-0 bg-gradient-to-br from-white/60 to-transparent"></div>
        <FiFileText className="text-6xl text-slate-300 mb-4 z-10" />
        <div className="w-3/4 h-2 bg-slate-200 rounded-full mb-3 z-10"></div>
        <div className="w-full h-2 bg-slate-200 rounded-full mb-3 z-10"></div>
        <div className="w-5/6 h-2 bg-slate-200 rounded-full mb-3 z-10"></div>
        <div className="w-2/3 h-2 bg-slate-200 rounded-full z-10"></div>
        
        <div className="absolute bottom-4 right-4 bg-slate-800/60 backdrop-blur-md text-white text-xs px-2 py-1 rounded-md font-medium z-10">
          2.4 MB
        </div>
      </div>

      <div className="flex-1">
        <OCRStatusCard status={ocrStatus} />
        {ocrStatus === 'Completed' && <ExtractedInfoCard />}
      </div>

      {ocrStatus === 'Completed' && (
        <div className="mt-6 flex gap-3">
          <button className="flex-1 flex items-center justify-center gap-2 bg-white border border-slate-200 text-slate-700 font-semibold py-3 px-4 rounded-xl hover:bg-slate-50 transition-colors shadow-sm">
            <FiDownload /> Download
          </button>
          <button className="flex-1 flex items-center justify-center gap-2 bg-slate-100 text-slate-700 font-semibold py-3 px-4 rounded-xl hover:bg-slate-200 transition-colors shadow-sm">
            <FiRefreshCw /> Replace File
          </button>
        </div>
      )}
    </div>
  );
};

export default PreviewDrawer;
