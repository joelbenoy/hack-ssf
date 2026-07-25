import React from 'react';
import { FiChevronRight } from 'react-icons/fi';

const CompletionCard = () => {
  return (
    <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm mb-6">
      <h3 className="text-lg font-bold text-slate-800 mb-6">Profile Completion</h3>
      
      <div className="flex items-center gap-6 mb-6">
        <div className="relative w-20 h-20 shrink-0">
          {/* SVG Circle Progress */}
          <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
            <path
              className="text-slate-100"
              strokeWidth="3"
              stroke="currentColor"
              fill="none"
              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
            />
            <path
              className="text-blue-600"
              strokeWidth="3"
              strokeDasharray="92, 100"
              strokeLinecap="round"
              stroke="currentColor"
              fill="none"
              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center flex-col">
            <span className="text-xl font-bold text-slate-800">92%</span>
          </div>
        </div>
        
        <div>
          <h4 className="font-bold text-slate-700 mb-1">Almost there!</h4>
          <p className="text-xs text-slate-500 font-medium">Complete your profile to unlock all features and improve record matching.</p>
        </div>
      </div>
      
      <div className="space-y-2">
        <button className="w-full flex items-center justify-between p-3 bg-slate-50 hover:bg-slate-100 rounded-xl transition-colors border border-slate-100 group">
          <span className="text-sm font-semibold text-slate-600 group-hover:text-blue-600 transition-colors">Add Emergency Contact</span>
          <FiChevronRight className="text-slate-400 group-hover:text-blue-500" />
        </button>
        <button className="w-full flex items-center justify-between p-3 bg-slate-50 hover:bg-slate-100 rounded-xl transition-colors border border-slate-100 group">
          <span className="text-sm font-semibold text-slate-600 group-hover:text-blue-600 transition-colors">Add Insurance Details</span>
          <FiChevronRight className="text-slate-400 group-hover:text-blue-500" />
        </button>
        <button className="w-full flex items-center justify-between p-3 bg-slate-50 hover:bg-slate-100 rounded-xl transition-colors border border-slate-100 group">
          <span className="text-sm font-semibold text-slate-600 group-hover:text-blue-600 transition-colors">Verify Phone Number</span>
          <FiChevronRight className="text-slate-400 group-hover:text-blue-500" />
        </button>
      </div>
    </div>
  );
};

export default CompletionCard;
