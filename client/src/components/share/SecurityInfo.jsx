import React from 'react';
import { FiShield, FiLock, FiEyeOff, FiFileText } from 'react-icons/fi';

const SecurityInfo = () => {
  return (
    <div className="bg-slate-900 rounded-3xl p-6 text-white shadow-lg mt-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-blue-500/20 rounded-xl flex items-center justify-center">
          <FiShield className="text-blue-400 text-xl" />
        </div>
        <div>
          <h3 className="font-bold text-lg">Bank-Grade Security</h3>
          <p className="text-slate-400 text-xs">Your privacy is our priority.</p>
        </div>
      </div>
      
      <div className="grid grid-cols-1 gap-4">
        <div className="flex items-start gap-3">
          <FiLock className="text-green-400 mt-0.5 shrink-0" />
          <div>
            <h4 className="text-sm font-bold">End-to-End Encryption</h4>
            <p className="text-xs text-slate-400">All shared links are encrypted and cannot be intercepted.</p>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <FiEyeOff className="text-purple-400 mt-0.5 shrink-0" />
          <div>
            <h4 className="text-sm font-bold">Patient Controlled</h4>
            <p className="text-xs text-slate-400">You decide who sees what, and when access expires.</p>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <FiFileText className="text-amber-400 mt-0.5 shrink-0" />
          <div>
            <h4 className="text-sm font-bold">Access Logging</h4>
            <p className="text-xs text-slate-400">Every view and download is logged for your auditing.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SecurityInfo;
