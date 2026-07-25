import React from 'react';
import { FiAlertTriangle } from 'react-icons/fi';

const DeleteModal = ({ isOpen, onClose, onConfirm, recordName }) => {
  if (!isOpen) return null;

  return (
    <>
      <div 
        className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[60]"
        onClick={onClose}
      ></div>
      
      <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 pointer-events-none">
        <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-sm w-full pointer-events-auto transform animate-in zoom-in-95 duration-200">
          <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center text-red-500 mx-auto mb-6">
            <FiAlertTriangle className="text-3xl" />
          </div>
          
          <h3 className="text-xl font-bold text-slate-800 text-center mb-2">Delete Record?</h3>
          <p className="text-slate-500 text-center mb-8">
            Are you sure you want to delete <span className="font-semibold text-slate-700">{recordName}</span>? This action cannot be undone.
          </p>
          
          <div className="flex gap-3">
            <button 
              onClick={onClose}
              className="flex-1 bg-white border border-slate-200 text-slate-700 font-semibold py-3 px-4 rounded-xl hover:bg-slate-50 transition-colors"
            >
              Cancel
            </button>
            <button 
              onClick={onConfirm}
              className="flex-1 bg-red-500 text-white font-semibold py-3 px-4 rounded-xl hover:bg-red-600 transition-colors shadow-lg shadow-red-500/30"
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default DeleteModal;
