import React from 'react';

const FeatureBadge = ({ title, icon: Icon, colorClass }) => {
  return (
    <div className="flex items-center gap-2 bg-white/50 backdrop-blur-sm border border-slate-200/60 px-3 py-1.5 rounded-full shadow-sm hover:-translate-y-0.5 transition-transform">
      <div className={`w-5 h-5 rounded-full flex items-center justify-center ${colorClass}`}>
        <Icon className="text-xs" />
      </div>
      <span className="text-xs font-semibold text-slate-700">{title}</span>
    </div>
  );
};

export default FeatureBadge;
