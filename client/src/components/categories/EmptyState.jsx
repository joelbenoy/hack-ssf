import React from 'react';
import { FiFolderMinus, FiUploadCloud } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';

const EmptyState = ({ categoryName }) => {
  const navigate = useNavigate();

  return (
    <div className="bg-white rounded-3xl border border-slate-200 p-12 flex flex-col items-center justify-center text-center shadow-sm">
      <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center text-slate-300 mb-6 shadow-inner">
        <FiFolderMinus className="text-4xl" />
      </div>
      
      <h3 className="text-xl font-bold text-slate-800 mb-2">No Records Available</h3>
      <p className="text-slate-500 max-w-md mx-auto mb-8">
        You haven't uploaded any {categoryName || 'documents'} yet. Upload your first document to start organizing.
      </p>
      
      <button 
        onClick={() => navigate('/dashboard/upload')}
        className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-medium px-6 py-3 rounded-xl shadow-lg shadow-blue-500/20 hover:-translate-y-0.5 transition-all"
      >
        <FiUploadCloud /> Upload Record
      </button>
    </div>
  );
};

export default EmptyState;
