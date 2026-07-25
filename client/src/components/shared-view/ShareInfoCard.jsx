import React from 'react';
import { FiShield, FiLock, FiClock, FiDownload } from 'react-icons/fi';
import { BsQrCode } from 'react-icons/bs';

const ShareInfoCard = () => {
  return (
    <div className="bg-slate-900 rounded-3xl p-6 text-white shadow-lg mb-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-blue-500/20 rounded-xl flex items-center justify-center">
          <FiShield className="text-blue-400 text-xl" />
        </div>
        <div>
          <h3 className="font-bold text-lg">Sharing Information</h3>
          <p className="text-slate-400 text-xs">Access granted by Patient</p>
        </div>
      </div>
      
      <div className="space-y-4">
        <div className="flex justify-between items-center border-b border-slate-700 pb-3">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Access Type</span>
          <span className="flex items-center gap-1.5 text-sm font-bold text-slate-200"><FiLock className="text-slate-400" /> Read Only</span>
        </div>
        
        <div className="flex justify-between items-center border-b border-slate-700 pb-3">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Download</span>
          <span className="flex items-center gap-1.5 text-sm font-bold text-green-400"><FiDownload /> Enabled</span>
        </div>

        <div className="flex justify-between items-center border-b border-slate-700 pb-3">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Method</span>
          <span className="flex items-center gap-1.5 text-sm font-bold text-blue-400"><BsQrCode /> QR Code</span>
        </div>

        <div className="flex justify-between items-center pb-1">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Expires</span>
          <span className="flex items-center gap-1.5 text-sm font-bold text-amber-400"><FiClock /> 21 Jul 2026</span>
        </div>
      </div>
    </div>
  );
};

export default ShareInfoCard;
