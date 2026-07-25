import React from 'react';
import { FiActivity, FiThermometer, FiUser, FiInfo } from 'react-icons/fi';

const ExtractedInfo = () => {
  return (
    <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm mb-6">
      <h3 className="text-lg font-bold text-slate-800 mb-4">Extracted Information</h3>
      
      <div className="grid grid-cols-2 gap-3 mb-4">
        <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
          <div className="flex items-center gap-1.5 text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">
            <FiActivity /> Blood Pressure
          </div>
          <p className="font-bold text-slate-800">120/80 <span className="text-xs text-slate-500 font-medium">mmHg</span></p>
        </div>
        
        <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
          <div className="flex items-center gap-1.5 text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">
            <FiThermometer /> Temperature
          </div>
          <p className="font-bold text-slate-800">98.6 <span className="text-xs text-slate-500 font-medium">°F</span></p>
        </div>

        <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
          <div className="flex items-center gap-1.5 text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">
            <FiUser /> Weight
          </div>
          <p className="font-bold text-slate-800">72 <span className="text-xs text-slate-500 font-medium">kg</span></p>
        </div>

        <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
          <div className="flex items-center gap-1.5 text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">
            <FiUser /> Height
          </div>
          <p className="font-bold text-slate-800">175 <span className="text-xs text-slate-500 font-medium">cm</span></p>
        </div>
      </div>

      <div className="bg-blue-50 border border-blue-100 rounded-xl p-4">
        <div className="flex items-center gap-2 mb-2">
          <FiInfo className="text-blue-500" />
          <h4 className="font-bold text-blue-900 text-sm">Doctor Notes</h4>
        </div>
        <p className="text-xs text-blue-800 font-medium leading-relaxed">
          Patient complained of mild headache and fatigue. 
          No history of allergies. Advised blood test if fever persists for more than 3 days.
        </p>
      </div>
    </div>
  );
};

export default ExtractedInfo;
