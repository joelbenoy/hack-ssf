import React from 'react';
import { FiLink, FiMail, FiCheck, FiShield } from 'react-icons/fi';
import { BsQrCode } from 'react-icons/bs';

const SharePreview = ({ selectedRecords, recipient, method, expiry, permissions }) => {
  const getMethodIcon = () => {
    switch (method) {
      case 'QR Code': return <BsQrCode className="text-2xl text-blue-600" />;
      case 'Email': return <FiMail className="text-2xl text-blue-600" />;
      default: return <FiLink className="text-2xl text-blue-600" />;
    }
  };

  return (
    <div className="bg-slate-900 rounded-[2rem] p-8 shadow-xl text-white relative overflow-hidden group">
      {/* Decorative BG */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500 rounded-full mix-blend-screen filter blur-[80px] opacity-40"></div>
      
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-8 border-b border-slate-700 pb-6">
          <h3 className="text-xl font-bold">Live Preview</h3>
          <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-lg">
            {getMethodIcon()}
          </div>
        </div>

        <div className="space-y-6">
          <div>
            <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-1">Recipient</p>
            <p className="font-bold text-lg">{recipient ? recipient.charAt(0).toUpperCase() + recipient.slice(1) : 'Not selected'}</p>
          </div>

          <div>
            <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-1">Records Included</p>
            <p className="font-medium text-blue-300">
              {selectedRecords.length > 0 ? `${selectedRecords.length} Document(s)` : 'None selected'}
            </p>
          </div>

          <div>
            <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-1">Expires In</p>
            <div className="inline-flex items-center gap-2 bg-slate-800 px-3 py-1.5 rounded-lg border border-slate-700">
              <FiClock className="text-amber-400" />
              <span className="font-bold text-sm text-amber-400">{expiry}</span>
            </div>
          </div>

          <div>
            <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2">Active Permissions</p>
            <div className="flex flex-wrap gap-2">
              {Object.keys(permissions).map(key => {
                if (!permissions[key]) return null;
                return (
                  <span key={key} className="flex items-center gap-1.5 bg-slate-800 text-slate-300 text-xs font-semibold px-2.5 py-1 rounded-md border border-slate-700">
                    <FiCheck className="text-green-400" /> {key}
                  </span>
                )
              })}
              {Object.values(permissions).every(v => !v) && (
                <span className="text-sm text-slate-500">Default settings</span>
              )}
            </div>
          </div>
        </div>
        
        <button className="w-full mt-10 bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 rounded-xl shadow-lg shadow-blue-600/30 transition-all flex items-center justify-center gap-2">
          <FiShield /> Generate Secure {method.split(' ')[0]}
        </button>
      </div>
    </div>
  );
};

// Simple Mock fix for missing icon
import { FiClock } from 'react-icons/fi';

export default SharePreview;
