import React from 'react';
import { FiCheck, FiFolder, FiUploadCloud } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';

const SuccessModal = ({ isOpen, onUploadAnother }) => {
  const navigate = useNavigate();
  
  if (!isOpen) return null;

  return (
    <>
      <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[60] transition-opacity"></div>
      
      <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
        <div className="bg-white rounded-[2.5rem] shadow-2xl p-10 max-w-md w-full relative overflow-hidden animate-in zoom-in-95 duration-300">
          
          {/* Decorative background blobs */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-green-100 rounded-full blur-3xl -mr-10 -mt-10"></div>
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-blue-100 rounded-full blur-3xl -ml-10 -mb-10"></div>
          
          <div className="relative z-10 flex flex-col items-center text-center">
            <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center text-white shadow-xl shadow-green-500/30 mb-6">
              <FiCheck className="text-4xl" />
            </div>
            
            <h2 className="text-2xl font-bold text-slate-800 mb-2">
              Medical Record Uploaded Successfully
            </h2>
            
            <p className="text-slate-500 mb-10 max-w-xs mx-auto leading-relaxed">
              Your document has been securely encrypted and added to your medical vault.
            </p>
            
            <div className="w-full space-y-3">
              <button 
                onClick={() => navigate('/dashboard/records')}
                className="w-full flex items-center justify-center gap-2 bg-slate-900 text-white font-semibold py-3.5 px-6 rounded-2xl hover:bg-slate-800 transition-colors shadow-lg shadow-slate-900/20"
              >
                <FiFolder /> Go to My Records
              </button>
              <button 
                onClick={onUploadAnother}
                className="w-full flex items-center justify-center gap-2 bg-blue-50 text-blue-600 font-semibold py-3.5 px-6 rounded-2xl hover:bg-blue-100 transition-colors border border-blue-100"
              >
                <FiUploadCloud /> Upload Another
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default SuccessModal;
