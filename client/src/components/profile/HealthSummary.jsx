import React from 'react';
import { FiFileText, FiActivity, FiHome, FiShare2 } from 'react-icons/fi';

const HealthSummary = () => {
  return (
    <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm mb-6">
      <h3 className="text-lg font-bold text-slate-800 mb-4">Health Summary</h3>
      
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 flex flex-col items-center justify-center text-center">
          <FiFileText className="text-blue-500 text-2xl mb-2" />
          <span className="text-2xl font-extrabold text-slate-800">42</span>
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Total Records</span>
        </div>
        <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 flex flex-col items-center justify-center text-center">
          <FiActivity className="text-emerald-500 text-2xl mb-2" />
          <span className="text-2xl font-extrabold text-slate-800">12</span>
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Lab Reports</span>
        </div>
        <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 flex flex-col items-center justify-center text-center">
          <FiHome className="text-purple-500 text-2xl mb-2" />
          <span className="text-2xl font-extrabold text-slate-800">5</span>
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Hospital Visits</span>
        </div>
        <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 flex flex-col items-center justify-center text-center">
          <FiShare2 className="text-amber-500 text-2xl mb-2" />
          <span className="text-2xl font-extrabold text-slate-800">18</span>
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Shared</span>
        </div>
      </div>
    </div>
  );
};

export default HealthSummary;
