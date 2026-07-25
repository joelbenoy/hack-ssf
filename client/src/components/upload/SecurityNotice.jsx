import React from 'react';
import { FiShield, FiLock, FiCloud, FiKey } from 'react-icons/fi';

const SecurityNotice = () => {
  return (
    <div className="bg-slate-50 border border-slate-200 rounded-3xl p-6 mt-8">
      <div className="flex items-center gap-2 mb-4">
        <FiShield className="text-green-500 text-lg" />
        <h3 className="font-bold text-slate-800">Your Privacy Matters</h3>
      </div>
      
      <p className="text-sm text-slate-600 mb-5 leading-relaxed">
        Your documents are encrypted and only accessible by you. We use bank-grade security to ensure your medical history remains private.
      </p>
      
      <div className="space-y-3">
        <div className="flex items-center gap-3 text-sm text-slate-600 font-medium">
          <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center border border-slate-200 shadow-sm text-slate-400">
            <FiKey />
          </div>
          Patient-controlled access
        </div>
        <div className="flex items-center gap-3 text-sm text-slate-600 font-medium">
          <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center border border-slate-200 shadow-sm text-slate-400">
            <FiCloud />
          </div>
          Secure cloud storage
        </div>
        <div className="flex items-center gap-3 text-sm text-slate-600 font-medium">
          <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center border border-slate-200 shadow-sm text-slate-400">
            <FiLock />
          </div>
          Temporary sharing available
        </div>
      </div>
    </div>
  );
};

export default SecurityNotice;
