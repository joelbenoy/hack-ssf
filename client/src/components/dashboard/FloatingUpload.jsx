import React from 'react';
import { FiUploadCloud } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';

const FloatingUpload = () => {
  const navigate = useNavigate();

  return (
    <button 
      onClick={() => navigate('/dashboard/upload')}
      className="fixed bottom-8 right-8 w-14 h-14 bg-blue-600 text-white rounded-full flex items-center justify-center shadow-xl shadow-blue-500/30 hover:bg-blue-700 hover:scale-105 hover:shadow-2xl hover:shadow-blue-500/40 transition-all z-40 group"
      title="Upload Record"
    >
      <FiUploadCloud className="text-2xl group-hover:-translate-y-1 transition-transform" />
    </button>
  );
};

export default FloatingUpload;
