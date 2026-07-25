import React, { useState } from 'react';
import { FiUploadCloud } from 'react-icons/fi';

const UploadDropzone = ({ onUpload }) => {
  const [isDragActive, setIsDragActive] = useState(false);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setIsDragActive(true);
    } else if (e.type === 'dragleave') {
      setIsDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);
    
    // Mock the file handling
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      onUpload(file.name);
    }
  };

  const handleChange = (e) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      onUpload(file.name);
    }
  };

  return (
    <div 
      className={`relative w-full rounded-[2rem] border-2 border-dashed p-10 flex flex-col items-center justify-center transition-all duration-300 ease-in-out cursor-pointer group min-h-[300px] overflow-hidden ${
        isDragActive 
          ? 'border-blue-500 bg-blue-50/50 shadow-inner' 
          : 'border-slate-300 hover:border-blue-400 bg-slate-50/50 hover:bg-slate-50'
      }`}
      onDragEnter={handleDrag}
      onDragLeave={handleDrag}
      onDragOver={handleDrag}
      onDrop={handleDrop}
    >
      <input 
        type="file" 
        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
        onChange={handleChange}
        accept=".pdf,.jpg,.jpeg,.png"
      />
      
      {/* Background Glow */}
      <div className={`absolute inset-0 bg-blue-400/10 blur-3xl rounded-full transition-opacity duration-300 ${isDragActive ? 'opacity-100 scale-150' : 'opacity-0 scale-100 group-hover:opacity-100 group-hover:scale-125'}`}></div>

      <div className="relative z-10 flex flex-col items-center">
        <div className={`w-20 h-20 rounded-full flex items-center justify-center mb-6 transition-all duration-300 shadow-xl ${
          isDragActive 
            ? 'bg-blue-600 text-white scale-110 shadow-blue-500/40' 
            : 'bg-white text-blue-600 shadow-blue-500/10 group-hover:scale-110 group-hover:shadow-blue-500/20 group-hover:bg-blue-50'
        }`}>
          <FiUploadCloud className={`text-3xl ${isDragActive ? 'animate-bounce' : ''}`} />
        </div>
        
        <h3 className="text-xl font-bold text-slate-800 mb-2">
          Drag & Drop your medical documents here
        </h3>
        <p className="text-slate-500 mb-6 font-medium">or <span className="text-blue-600 group-hover:underline">Browse Files</span></p>
        
        <div className="flex gap-3 text-xs font-semibold text-slate-400">
          <span className="bg-white px-3 py-1.5 rounded-lg border border-slate-200 shadow-sm">PDF, JPG, PNG</span>
          <span className="bg-white px-3 py-1.5 rounded-lg border border-slate-200 shadow-sm">Max 20 MB</span>
        </div>
      </div>
    </div>
  );
};

export default UploadDropzone;
