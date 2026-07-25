import React from 'react';
import { FiShare2, FiShield } from 'react-icons/fi';

const EmptyState = () => {
  return (
    <div className="bg-white rounded-3xl border border-slate-200 p-12 flex flex-col items-center justify-center text-center shadow-sm w-full">
      <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center text-slate-300 mb-6 shadow-inner relative">
        <FiShare2 className="text-4xl" />
        <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-sm border border-slate-100">
          <FiShield className="text-green-400 text-xl" />
        </div>
      </div>
      
      <h3 className="text-xl font-bold text-slate-800 mb-2">No Active Shares</h3>
      <p className="text-slate-500 max-w-md mx-auto mb-8">
        You haven't securely shared any documents yet. Create your first temporary share link or QR code to safely provide access to your medical records.
      </p>
      
      <button 
        className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl shadow-lg shadow-blue-500/20 hover:-translate-y-0.5 transition-all"
      >
        Create Share Now
      </button>
    </div>
  );
};

export default EmptyState;
