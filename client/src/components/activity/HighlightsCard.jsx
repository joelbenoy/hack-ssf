import React from 'react';
import { FiStar, FiShare2, FiUploadCloud } from 'react-icons/fi';
import { BsQrCode } from 'react-icons/bs';

const HighlightItem = ({ icon: Icon, title, subtitle, colorClass }) => (
  <div className="flex items-center gap-4 p-3 bg-slate-50 hover:bg-slate-100 rounded-xl transition-colors cursor-default border border-slate-100">
    <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${colorClass}`}>
      <Icon className="text-lg" />
    </div>
    <div className="min-w-0">
      <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-0.5">{title}</p>
      <p className="text-sm font-bold text-slate-700 truncate">{subtitle}</p>
    </div>
  </div>
);

const HighlightsCard = () => {
  return (
    <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm mb-6">
      <h3 className="text-lg font-bold text-slate-800 mb-4">Activity Highlights</h3>
      
      <div className="flex flex-col gap-3">
        <HighlightItem 
          icon={FiStar} 
          title="Most Viewed" 
          subtitle="MRI Brain Scan" 
          colorClass="bg-amber-100 text-amber-600" 
        />
        <HighlightItem 
          icon={FiShare2} 
          title="Most Shared" 
          subtitle="Complete Blood Count" 
          colorClass="bg-blue-100 text-blue-600" 
        />
        <HighlightItem 
          icon={FiUploadCloud} 
          title="Recent Upload" 
          subtitle="Prescription_Apollo.pdf" 
          colorClass="bg-emerald-100 text-emerald-600" 
        />
        <HighlightItem 
          icon={BsQrCode} 
          title="Latest QR" 
          subtitle="Insurance Policy" 
          colorClass="bg-teal-100 text-teal-600" 
        />
      </div>
    </div>
  );
};

export default HighlightsCard;
