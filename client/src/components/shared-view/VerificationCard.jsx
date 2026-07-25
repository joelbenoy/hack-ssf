import React from 'react';
import { FiCheckCircle, FiLock, FiUserCheck } from 'react-icons/fi';
import { BsQrCode } from 'react-icons/bs';

const VerificationCard = () => {
  return (
    <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm mb-6">
      <h3 className="text-lg font-bold text-slate-800 mb-4">Verified Share</h3>
      
      <div className="space-y-3">
        <div className="flex items-center gap-3 p-3 bg-green-50 rounded-xl border border-green-100">
          <BsQrCode className="text-green-600 text-lg" />
          <span className="text-sm font-bold text-green-800">QR Code Verified</span>
        </div>
        
        <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-xl border border-blue-100">
          <FiLock className="text-blue-600 text-lg" />
          <span className="text-sm font-bold text-blue-800">Encrypted Transfer</span>
        </div>

        <div className="flex items-center gap-3 p-3 bg-purple-50 rounded-xl border border-purple-100">
          <FiUserCheck className="text-purple-600 text-lg" />
          <span className="text-sm font-bold text-purple-800">Patient Approved</span>
        </div>
      </div>
      
      <div className="mt-4 pt-4 border-t border-slate-200">
        <p className="text-xs font-semibold text-slate-500 leading-relaxed text-center">
          This medical information belongs to the patient. Unauthorized copying, distribution, or modification is strictly prohibited.
        </p>
      </div>
    </div>
  );
};

export default VerificationCard;
