import React, { useState } from 'react';
import { FiPlus, FiFileText, FiActivity, FiArchive, FiHeart } from 'react-icons/fi';

const FloatingUpload = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {isOpen && (
        <div className="mb-4 space-y-3 flex flex-col items-end animate-in slide-in-from-bottom-5 fade-in duration-200">
          <button className="flex items-center gap-3 bg-white px-4 py-2 rounded-xl shadow-lg border border-gray-100 hover:bg-blue-50 hover:text-blue-600 transition-colors group">
            <span className="font-medium text-sm text-gray-700 group-hover:text-blue-600">Upload Prescription</span>
            <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center"><FiFileText /></div>
          </button>
          
          <button className="flex items-center gap-3 bg-white px-4 py-2 rounded-xl shadow-lg border border-gray-100 hover:bg-teal-50 hover:text-teal-600 transition-colors group">
            <span className="font-medium text-sm text-gray-700 group-hover:text-teal-600">Upload Lab Report</span>
            <div className="w-8 h-8 rounded-full bg-teal-100 text-teal-600 flex items-center justify-center"><FiActivity /></div>
          </button>
          
          <button className="flex items-center gap-3 bg-white px-4 py-2 rounded-xl shadow-lg border border-gray-100 hover:bg-indigo-50 hover:text-indigo-600 transition-colors group">
            <span className="font-medium text-sm text-gray-700 group-hover:text-indigo-600">Upload Hospital Bill</span>
            <div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center"><FiArchive /></div>
          </button>
          
          <button className="flex items-center gap-3 bg-white px-4 py-2 rounded-xl shadow-lg border border-gray-100 hover:bg-rose-50 hover:text-rose-600 transition-colors group">
            <span className="font-medium text-sm text-gray-700 group-hover:text-rose-600">Upload Insurance</span>
            <div className="w-8 h-8 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center"><FiHeart /></div>
          </button>
        </div>
      )}
      
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 bg-gradient-healthcare text-white rounded-full shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all flex items-center justify-center"
      >
        <FiPlus className={`text-2xl transition-transform duration-300 ${isOpen ? 'rotate-45' : 'rotate-0'}`} />
      </button>
    </div>
  );
};

export default FloatingUpload;
