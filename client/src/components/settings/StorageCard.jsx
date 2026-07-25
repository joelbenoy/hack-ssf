import React from 'react';
import { FiHardDrive, FiFileText, FiImage, FiZap } from 'react-icons/fi';

const StorageCard = () => {
  return (
    <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm animate-in fade-in duration-300">
      <h2 className="text-xl font-bold text-slate-800 mb-6">Storage Usage</h2>
      
      <div className="bg-slate-50 border border-slate-100 rounded-2xl p-6 mb-6 relative overflow-hidden">
        <div className="absolute -right-10 -top-10 text-slate-200/50">
          <FiHardDrive className="w-48 h-48" />
        </div>
        
        <div className="relative z-10">
          <div className="flex items-end gap-2 mb-4">
            <span className="text-4xl font-extrabold text-slate-800">1.2</span>
            <span className="text-lg font-bold text-slate-500 mb-1">GB / 15 GB</span>
          </div>
          
          <div className="w-full bg-slate-200 rounded-full h-3 mb-2 flex overflow-hidden">
            <div className="bg-blue-500 h-full" style={{ width: '4%' }}></div>
            <div className="bg-emerald-500 h-full" style={{ width: '3%' }}></div>
            <div className="bg-purple-500 h-full" style={{ width: '1%' }}></div>
          </div>
          <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">8% Used • Free Plan</p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-8">
        <div className="flex flex-col items-center justify-center p-3 bg-white border border-slate-100 rounded-xl shadow-sm">
          <div className="w-3 h-3 rounded-full bg-blue-500 mb-2"></div>
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">PDF Docs</span>
          <span className="text-sm font-bold text-slate-700">600 MB</span>
        </div>
        <div className="flex flex-col items-center justify-center p-3 bg-white border border-slate-100 rounded-xl shadow-sm">
          <div className="w-3 h-3 rounded-full bg-emerald-500 mb-2"></div>
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Images</span>
          <span className="text-sm font-bold text-slate-700">450 MB</span>
        </div>
        <div className="flex flex-col items-center justify-center p-3 bg-white border border-slate-100 rounded-xl shadow-sm">
          <div className="w-3 h-3 rounded-full bg-purple-500 mb-2"></div>
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Other</span>
          <span className="text-sm font-bold text-slate-700">150 MB</span>
        </div>
      </div>

      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-5 text-white flex items-center justify-between shadow-lg shadow-blue-500/20">
        <div>
          <h4 className="font-bold flex items-center gap-2"><FiZap className="text-amber-300 fill-amber-300" /> Premium Storage</h4>
          <p className="text-blue-100 text-xs mt-1 max-w-[200px]">Upgrade to 100GB and enable family sharing features.</p>
        </div>
        <button className="px-4 py-2 bg-white text-blue-600 font-bold rounded-xl text-sm shadow-sm hover:bg-slate-50 transition-colors">
          Upgrade Now
        </button>
      </div>
      
    </div>
  );
};

export default StorageCard;
