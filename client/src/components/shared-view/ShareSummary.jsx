import React from 'react';
import { FiFileText, FiGrid, FiClock, FiActivity } from 'react-icons/fi';

const StatBox = ({ icon: Icon, label, value, colorClass }) => (
  <div className="bg-white rounded-3xl border border-slate-200 p-5 shadow-sm flex items-center gap-4 hover:shadow-md hover:-translate-y-0.5 transition-all">
    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-xl shrink-0 ${colorClass}`}>
      <Icon />
    </div>
    <div>
      <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">{label}</p>
      <p className="text-xl font-bold text-slate-800">{value}</p>
    </div>
  </div>
);

const ShareSummary = () => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
      <StatBox icon={FiFileText} label="Shared Docs" value="12" colorClass="bg-blue-50 text-blue-600" />
      <StatBox icon={FiGrid} label="Categories" value="4" colorClass="bg-purple-50 text-purple-600" />
      <StatBox icon={FiClock} label="Valid Until" value="23h 14m" colorClass="bg-amber-50 text-amber-600" />
      <StatBox icon={FiActivity} label="Last Updated" value="Today" colorClass="bg-emerald-50 text-emerald-600" />
    </div>
  );
};

export default ShareSummary;
