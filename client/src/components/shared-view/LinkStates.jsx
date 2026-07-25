import React from 'react';
import { FiClock, FiShieldOff, FiAlertTriangle } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';

export const ExpiredState = () => {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="bg-white max-w-md w-full rounded-3xl p-10 text-center shadow-xl border border-slate-200">
        <div className="w-24 h-24 bg-amber-50 rounded-full flex items-center justify-center mx-auto mb-6">
          <FiClock className="text-4xl text-amber-500" />
        </div>
        <h2 className="text-2xl font-extrabold text-slate-800 mb-2">This Secure Link Has Expired</h2>
        <p className="text-slate-500 font-medium mb-8">
          The sharing period set by the patient has ended. To protect their privacy, access to these medical records has been revoked.
        </p>
        <button 
          onClick={() => navigate('/')}
          className="w-full py-4 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl shadow-lg transition-colors"
        >
          Return to Home
        </button>
      </div>
    </div>
  );
};

export const InvalidState = () => {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="bg-white max-w-md w-full rounded-3xl p-10 text-center shadow-xl border border-slate-200">
        <div className="w-24 h-24 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-6 relative">
          <FiShieldOff className="text-4xl text-red-500" />
          <div className="absolute -bottom-2 -right-2 bg-white rounded-full p-1 shadow-sm">
            <FiAlertTriangle className="text-amber-500 text-xl" />
          </div>
        </div>
        <h2 className="text-2xl font-extrabold text-slate-800 mb-2">Invalid Share Link</h2>
        <p className="text-slate-500 font-medium mb-8">
          This link is unavailable, malformed, or access has been manually revoked by the patient.
        </p>
        <button 
          onClick={() => navigate('/')}
          className="w-full py-4 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl shadow-lg transition-colors"
        >
          Return to Home
        </button>
      </div>
    </div>
  );
};
