import React from 'react';
import { FiCheckCircle, FiEdit2 } from 'react-icons/fi';

const ProfileCard = () => {
  return (
    <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm mb-6 relative">
      {/* Gradient Banner */}
      <div className="h-32 bg-gradient-to-r from-blue-600 to-indigo-600 relative">
        <button className="absolute top-4 right-4 p-2 bg-white/20 hover:bg-white/30 backdrop-blur-md rounded-full text-white transition-colors">
          <FiEdit2 />
        </button>
      </div>
      
      <div className="px-6 pb-6 pt-0 relative">
        {/* Avatar */}
        <div className="absolute -top-12 border-4 border-white rounded-full overflow-hidden w-24 h-24 bg-slate-100 shadow-md flex items-center justify-center text-3xl font-bold text-slate-400">
          <span className="opacity-50">MH</span>
        </div>
        
        <div className="pt-16">
          <div className="flex items-center gap-2 mb-1">
            <h2 className="text-2xl font-bold text-slate-800">Muhammed Hisham</h2>
            <FiCheckCircle className="text-blue-500 text-lg" title="Verified Profile" />
          </div>
          <p className="text-slate-500 font-medium mb-6">hisham@example.com</p>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-slate-50 rounded-xl p-3 border border-slate-100">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Member Since</p>
              <p className="font-bold text-slate-700">July 2026</p>
            </div>
            <div className="bg-green-50 rounded-xl p-3 border border-green-100">
              <p className="text-xs font-bold text-green-600 uppercase tracking-wider mb-1">Account Status</p>
              <p className="font-bold text-green-700">Active</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileCard;
