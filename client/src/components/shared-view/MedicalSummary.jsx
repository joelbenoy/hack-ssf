import React from 'react';
import { FiFileText, FiCheckCircle } from 'react-icons/fi';

const MedicalSummary = () => {
  return (
    <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm mb-6">
      <div className="flex items-center gap-2 mb-4">
        <FiFileText className="text-blue-500 text-lg" />
        <h3 className="text-lg font-bold text-slate-800">Medical Summary</h3>
      </div>
      
      <div className="bg-slate-50 rounded-2xl p-5 border border-slate-100">
        <p className="text-sm text-slate-700 leading-relaxed mb-4">
          Patient diagnosed with <span className="font-bold text-slate-900">Viral Fever</span>. 
          Advised complete bed rest for 3 days and increased fluid intake.
        </p>
        
        <div className="space-y-2">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Prescription Includes:</p>
          <div className="flex items-center gap-2 text-sm font-medium text-slate-700 bg-white p-2 rounded-lg border border-slate-200">
            <FiCheckCircle className="text-green-500" /> Paracetamol (650mg) - SOS
          </div>
          <div className="flex items-center gap-2 text-sm font-medium text-slate-700 bg-white p-2 rounded-lg border border-slate-200">
            <FiCheckCircle className="text-green-500" /> Azithromycin (500mg) - 1x Daily
          </div>
          <div className="flex items-center gap-2 text-sm font-medium text-slate-700 bg-white p-2 rounded-lg border border-slate-200">
            <FiCheckCircle className="text-green-500" /> Vitamin C (500mg) - 2x Daily
          </div>
        </div>
        
        <div className="mt-4 pt-4 border-t border-slate-200">
          <p className="text-sm font-bold text-blue-700">Follow-up after 7 days.</p>
        </div>
      </div>
    </div>
  );
};

export default MedicalSummary;
