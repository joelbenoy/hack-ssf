import React from 'react';
import { FiDroplet, FiAlertTriangle, FiUpload, FiActivity, FiPhoneCall, FiShare2 } from 'react-icons/fi';

const HealthSnapshot = () => {
  return (
    <div className="rounded-2xl p-6 bg-gradient-to-br from-gray-900 to-gray-800 text-white shadow-xl relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute -top-10 -right-10 w-40 h-40 bg-teal-500 rounded-full mix-blend-multiply filter blur-2xl opacity-50"></div>
      <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-blue-500 rounded-full mix-blend-multiply filter blur-2xl opacity-50"></div>
      
      <div className="relative z-10">
        <h3 className="text-lg font-bold text-white mb-6">Health Snapshot</h3>
        
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/10">
            <div className="flex items-center gap-2 text-rose-400 mb-1">
              <FiDroplet />
              <span className="text-xs uppercase tracking-wider font-semibold">Blood Group</span>
            </div>
            <p className="text-2xl font-bold">O+</p>
          </div>
          
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/10">
            <div className="flex items-center gap-2 text-amber-400 mb-1">
              <FiAlertTriangle />
              <span className="text-xs uppercase tracking-wider font-semibold">Allergies</span>
            </div>
            <p className="text-lg font-bold">Penicillin</p>
          </div>
        </div>
        
        <div className="mt-4 space-y-3">
          <div className="flex justify-between items-center bg-white/5 p-3 rounded-lg border border-white/5">
            <div className="flex items-center gap-3">
              <div className="bg-white/20 p-2 rounded-md"><FiUpload /></div>
              <span className="text-sm font-medium">Latest Upload</span>
            </div>
            <span className="text-sm text-gray-300">Today</span>
          </div>
          
          <div className="flex justify-between items-center bg-white/5 p-3 rounded-lg border border-white/5">
            <div className="flex items-center gap-3">
              <div className="bg-white/20 p-2 rounded-md"><FiActivity /></div>
              <span className="text-sm font-medium">Recent Lab Test</span>
            </div>
            <span className="text-sm text-gray-300">CBC (Normal)</span>
          </div>
          
          <div className="flex justify-between items-center bg-white/5 p-3 rounded-lg border border-white/5">
            <div className="flex items-center gap-3">
              <div className="bg-white/20 p-2 rounded-md"><FiPhoneCall /></div>
              <span className="text-sm font-medium">Emergency</span>
            </div>
            <span className="text-sm text-gray-300">Jane (Wife)</span>
          </div>
          
          <div className="flex justify-between items-center bg-white/5 p-3 rounded-lg border border-white/5">
            <div className="flex items-center gap-3">
              <div className="bg-teal-500/40 p-2 rounded-md text-teal-300"><FiShare2 /></div>
              <span className="text-sm font-medium text-teal-100">Active Links</span>
            </div>
            <span className="text-sm font-bold text-teal-300">2 Active</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HealthSnapshot;
