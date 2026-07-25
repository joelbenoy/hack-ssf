import React from 'react';
import { FiFolderPlus } from 'react-icons/fi';

const EmptyState = ({ onUpload }) => {
  return (
    <div className="bg-white rounded-3xl border border-slate-200 p-12 flex flex-col items-center justify-center text-center shadow-sm min-h-[400px]">
      <div className="relative mb-8">
        <div className="absolute inset-0 bg-blue-100 rounded-full blur-2xl opacity-60 transform scale-150"></div>
        <div className="w-24 h-24 bg-blue-50 text-blue-500 rounded-full flex items-center justify-center relative z-10 border-4 border-white shadow-lg">
          <FiFolderPlus className="text-4xl" />
        </div>
        
        {/* Floating small elements */}
        <div className="absolute -top-4 -right-4 w-8 h-8 bg-teal-50 rounded-lg border border-teal-100 animate-bounce-slow"></div>
        <div className="absolute -bottom-2 -left-6 w-6 h-6 bg-purple-50 rounded-full border border-purple-100 animate-float"></div>
      </div>
      
      <h3 className="text-2xl font-bold text-slate-800 mb-2">No Medical Records Found</h3>
      <p className="text-slate-500 max-w-md mx-auto mb-8">
        Your vault is currently empty. Start building your secure medical history by uploading your first prescription or lab report.
      </p>
      
      <button 
        onClick={onUpload}
        className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-xl shadow-lg shadow-blue-500/30 hover:shadow-blue-500/40 hover:-translate-y-0.5 transition-all"
      >
        <FiFolderPlus />
        Upload First Record
      </button>
    </div>
  );
};

export default EmptyState;
