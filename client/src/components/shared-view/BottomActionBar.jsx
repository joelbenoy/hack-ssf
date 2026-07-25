import React from 'react';
import { FiDownload, FiPrinter, FiX } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';

const BottomActionBar = () => {
  const navigate = useNavigate();

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-md border-t border-slate-200 p-4 shadow-[0_-4px_20px_-10px_rgba(0,0,0,0.1)] z-40">
      <div className="max-w-7xl mx-auto flex items-center justify-between sm:justify-end gap-4">
        
        <button 
          className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-6 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl transition-colors"
        >
          <FiPrinter className="text-lg" /> 
          <span className="hidden sm:inline">Print All</span>
        </button>
        
        <button 
          className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-lg shadow-blue-500/20 transition-colors"
        >
          <FiDownload className="text-lg" /> 
          <span className="hidden sm:inline">Download All</span>
        </button>
        
        <div className="w-px h-8 bg-slate-300 mx-2 hidden sm:block"></div>
        
        <button 
          onClick={() => navigate('/')}
          className="hidden sm:flex items-center justify-center gap-2 px-6 py-3 bg-white hover:bg-red-50 text-slate-500 hover:text-red-600 font-bold rounded-xl border border-slate-200 hover:border-red-200 transition-colors"
        >
          <FiX className="text-lg" /> Close
        </button>
      </div>
    </div>
  );
};

export default BottomActionBar;
