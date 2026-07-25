import React from 'react';

const AnalyticsSection = () => {
  return (
    <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm mb-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-bold text-slate-800">Monthly Volume</h3>
        <span className="text-xs font-bold text-slate-400 bg-slate-100 px-2 py-1 rounded-md">Jul 2026</span>
      </div>
      
      <div className="space-y-5">
        
        <div>
          <div className="flex justify-between items-center mb-1">
            <span className="text-xs font-bold text-slate-600 uppercase tracking-wider">Uploads</span>
            <span className="text-sm font-bold text-slate-800">45</span>
          </div>
          <div className="w-full bg-slate-100 rounded-full h-2">
            <div className="bg-emerald-500 h-2 rounded-full" style={{ width: '85%' }}></div>
          </div>
        </div>

        <div>
          <div className="flex justify-between items-center mb-1">
            <span className="text-xs font-bold text-slate-600 uppercase tracking-wider">Views</span>
            <span className="text-sm font-bold text-slate-800">128</span>
          </div>
          <div className="w-full bg-slate-100 rounded-full h-2">
            <div className="bg-purple-500 h-2 rounded-full" style={{ width: '95%' }}></div>
          </div>
        </div>
        
        <div>
          <div className="flex justify-between items-center mb-1">
            <span className="text-xs font-bold text-slate-600 uppercase tracking-wider">Shares</span>
            <span className="text-sm font-bold text-slate-800">24</span>
          </div>
          <div className="w-full bg-slate-100 rounded-full h-2">
            <div className="bg-blue-500 h-2 rounded-full" style={{ width: '45%' }}></div>
          </div>
        </div>

        <div>
          <div className="flex justify-between items-center mb-1">
            <span className="text-xs font-bold text-slate-600 uppercase tracking-wider">QR Scans</span>
            <span className="text-sm font-bold text-slate-800">12</span>
          </div>
          <div className="w-full bg-slate-100 rounded-full h-2">
            <div className="bg-teal-500 h-2 rounded-full" style={{ width: '25%' }}></div>
          </div>
        </div>
        
      </div>
    </div>
  );
};

export default AnalyticsSection;
