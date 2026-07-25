import React from 'react';
import { FiEdit3 } from 'react-icons/fi';

const ExtractedInfoCard = () => {
  return (
    <div className="bg-gradient-to-br from-slate-50 to-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden animate-in slide-in-from-bottom-4 duration-500">
      <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-white/50">
        <h3 className="font-bold text-slate-800">Extracted Information</h3>
        <span className="bg-green-100 text-green-700 text-[10px] font-bold px-2 py-1 rounded-md tracking-wider uppercase border border-green-200">
          98% Confidence
        </span>
      </div>
      
      <div className="p-6">
        <div className="grid grid-cols-2 gap-y-5 gap-x-4">
          <div>
            <span className="block text-xs font-semibold text-slate-400 mb-1">Detected Category</span>
            <span className="inline-block bg-blue-50 text-blue-700 text-xs font-bold px-2 py-1 rounded-md border border-blue-100">Prescription</span>
          </div>
          <div>
            <span className="block text-xs font-semibold text-slate-400 mb-1">Date</span>
            <span className="font-medium text-slate-800">20 Jul 2026</span>
          </div>
          <div className="col-span-2">
            <span className="block text-xs font-semibold text-slate-400 mb-1">Hospital</span>
            <span className="font-medium text-slate-800 text-lg">Apollo Hospital</span>
          </div>
          <div>
            <span className="block text-xs font-semibold text-slate-400 mb-1">Doctor</span>
            <span className="font-medium text-slate-800">Dr. Rahul Sharma</span>
          </div>
          <div>
            <span className="block text-xs font-semibold text-slate-400 mb-1">Details</span>
            <span className="font-medium text-slate-800">5 Medicines</span>
          </div>
        </div>
        
        <button className="w-full mt-6 flex items-center justify-center gap-2 bg-white border border-slate-200 text-slate-700 font-semibold py-2.5 rounded-xl hover:bg-slate-50 transition-colors shadow-sm">
          <FiEdit3 />
          Edit Details
        </button>
      </div>
    </div>
  );
};

export default ExtractedInfoCard;
