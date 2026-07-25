import React from 'react';
import { FiActivity, FiAlertCircle, FiHeart, FiShield } from 'react-icons/fi';

const MedicalInfoCard = () => {
  return (
    <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm mb-6">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xl font-bold text-slate-800">Medical Profile</h3>
        <button className="text-sm font-bold text-blue-600 hover:text-blue-700">Edit</button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-red-50 border border-red-100 p-4 rounded-2xl text-center">
          <p className="text-xs font-bold text-red-400 uppercase tracking-wider mb-1">Blood Group</p>
          <p className="text-2xl font-extrabold text-red-600">O+</p>
        </div>
        <div className="bg-blue-50 border border-blue-100 p-4 rounded-2xl text-center">
          <p className="text-xs font-bold text-blue-400 uppercase tracking-wider mb-1">Height</p>
          <p className="text-2xl font-extrabold text-blue-600">175<span className="text-sm font-bold ml-1">cm</span></p>
        </div>
        <div className="bg-emerald-50 border border-emerald-100 p-4 rounded-2xl text-center">
          <p className="text-xs font-bold text-emerald-400 uppercase tracking-wider mb-1">Weight</p>
          <p className="text-2xl font-extrabold text-emerald-600">72<span className="text-sm font-bold ml-1">kg</span></p>
        </div>
        <div className="bg-purple-50 border border-purple-100 p-4 rounded-2xl text-center flex flex-col items-center justify-center">
          <p className="text-xs font-bold text-purple-400 uppercase tracking-wider mb-1">BMI</p>
          <p className="text-2xl font-extrabold text-purple-600">23.5</p>
        </div>
      </div>
      
      <div className="space-y-4">
        
        <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl">
          <div className="flex items-center gap-2 mb-2">
            <FiAlertCircle className="text-amber-500" />
            <h4 className="font-bold text-slate-700 text-sm">Known Allergies</h4>
          </div>
          <div className="flex flex-wrap gap-2">
            <span className="bg-white border border-slate-200 px-3 py-1 rounded-lg text-sm font-medium text-slate-600">Penicillin</span>
            <span className="bg-white border border-slate-200 px-3 py-1 rounded-lg text-sm font-medium text-slate-600">Peanuts</span>
          </div>
        </div>

        <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl">
          <div className="flex items-center gap-2 mb-2">
            <FiActivity className="text-blue-500" />
            <h4 className="font-bold text-slate-700 text-sm">Current Medications</h4>
          </div>
          <div className="flex flex-wrap gap-2">
            <span className="bg-white border border-slate-200 px-3 py-1 rounded-lg text-sm font-medium text-slate-600">Vitamin D3 (Weekly)</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl">
            <div className="flex items-center gap-2 mb-2">
              <FiHeart className="text-rose-500" />
              <h4 className="font-bold text-slate-700 text-sm">Primary Care</h4>
            </div>
            <p className="text-sm font-bold text-slate-800">Dr. Sarah Smith</p>
            <p className="text-xs text-slate-500 font-medium">Apollo City Center Hospital</p>
          </div>
          <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl">
            <div className="flex items-center gap-2 mb-2">
              <FiShield className="text-teal-500" />
              <h4 className="font-bold text-slate-700 text-sm">Health Insurance</h4>
            </div>
            <p className="text-sm font-bold text-slate-800">BlueCross BlueShield</p>
            <p className="text-xs text-slate-500 font-medium font-mono">POL-8493-2026</p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default MedicalInfoCard;
