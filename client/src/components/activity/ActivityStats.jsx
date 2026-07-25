import React from 'react';
import { FiActivity, FiUploadCloud, FiShare2, FiDownload } from 'react-icons/fi';
import { BsArrowUpRight, BsArrowDownRight } from 'react-icons/bs';

const StatCard = ({ title, count, todayCount, icon: Icon, trend, isPositive, colorClass }) => (
  <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group cursor-default">
    <div className="flex justify-between items-start mb-4">
      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-xl shrink-0 transition-transform duration-300 group-hover:scale-110 ${colorClass}`}>
        <Icon />
      </div>
      <div className={`flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-full ${isPositive ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
        {isPositive ? <BsArrowUpRight /> : <BsArrowDownRight />} {trend}
      </div>
    </div>
    
    <div>
      <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-1">{title}</h3>
      <div className="flex items-baseline gap-2">
        <span className="text-3xl font-extrabold text-slate-800">{count}</span>
        <span className="text-sm font-semibold text-slate-400">total</span>
      </div>
      <p className="text-sm font-medium text-slate-500 mt-2">
        <span className="text-blue-600 font-bold">+{todayCount}</span> today
      </p>
    </div>
  </div>
);

const ActivityStats = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      <StatCard title="Total Activities" count="1,248" todayCount="12" icon={FiActivity} trend="8%" isPositive={true} colorClass="bg-blue-50 text-blue-600" />
      <StatCard title="Uploads" count="456" todayCount="3" icon={FiUploadCloud} trend="12%" isPositive={true} colorClass="bg-emerald-50 text-emerald-600" />
      <StatCard title="Shares" count="89" todayCount="5" icon={FiShare2} trend="24%" isPositive={true} colorClass="bg-purple-50 text-purple-600" />
      <StatCard title="Downloads" count="34" todayCount="1" icon={FiDownload} trend="2%" isPositive={false} colorClass="bg-amber-50 text-amber-600" />
    </div>
  );
};

export default ActivityStats;
