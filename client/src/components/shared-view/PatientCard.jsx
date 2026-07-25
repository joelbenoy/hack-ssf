import React from 'react';
import { FiUser, FiInfo, FiHeart, FiPhone, FiHome, FiStar } from 'react-icons/fi';

const PatientCard = () => {
  return (
    <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm mb-6">
      <div className="flex items-center gap-5 mb-6">
        <div className="w-16 h-16 rounded-2xl bg-blue-100 text-blue-600 flex items-center justify-center text-2xl font-bold border-2 border-white shadow-md">
          JD
        </div>
        <div>
          <h2 className="text-xl font-bold text-slate-800">John Doe</h2>
          <p className="text-sm text-slate-500 font-medium">32 Yrs • Male • <span className="text-red-500 font-bold">O+</span></p>
        </div>
      </div>
      
      <div className="grid grid-cols-1 gap-4 mb-6">
        <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl">
          <div className="w-8 h-8 rounded-lg bg-white text-slate-400 flex items-center justify-center shadow-sm">
            <FiPhone />
          </div>
          <div>
            <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Emergency Contact</p>
            <p className="text-sm font-bold text-slate-700">+1 (555) 123-4567</p>
          </div>
        </div>
        
        <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl">
          <div className="w-8 h-8 rounded-lg bg-white text-slate-400 flex items-center justify-center shadow-sm">
            <FiStar />
          </div>
          <div>
            <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Primary Doctor</p>
            <p className="text-sm font-bold text-slate-700">Dr. Sarah Smith</p>
          </div>
        </div>

        <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl">
          <div className="w-8 h-8 rounded-lg bg-white text-slate-400 flex items-center justify-center shadow-sm">
            <FiHome />
          </div>
          <div>
            <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Hospital</p>
            <p className="text-sm font-bold text-slate-700">Apollo City Center</p>
          </div>
        </div>
      </div>
      
      <div className="bg-amber-50 border border-amber-100 rounded-xl p-4 flex items-start gap-3">
        <FiInfo className="text-amber-500 text-lg shrink-0 mt-0.5" />
        <p className="text-xs font-medium text-amber-800">
          Some personal information may be hidden depending on sharing permissions set by the patient.
        </p>
      </div>
    </div>
  );
};

export default PatientCard;
