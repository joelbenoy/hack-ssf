import React from 'react';
import { FiUploadCloud, FiShare2, FiEdit2 } from 'react-icons/fi';
import { BsQrCode } from 'react-icons/bs';

const ActivityItem = ({ icon: Icon, title, time, colorClass }) => (
  <div className="flex items-center gap-3 mb-4 last:mb-0">
    <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${colorClass}`}>
      <Icon className="text-sm" />
    </div>
    <div className="flex-1 min-w-0">
      <p className="text-sm font-bold text-slate-700 truncate">{title}</p>
    </div>
    <span className="text-xs font-bold text-slate-400 whitespace-nowrap">{time}</span>
  </div>
);

const RecentActivity = () => {
  return (
    <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm mb-6">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-bold text-slate-800">Recent Activity</h3>
        <button className="text-xs font-bold text-blue-600 hover:text-blue-700 uppercase tracking-wider">View All</button>
      </div>
      
      <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4">
        <ActivityItem 
          icon={FiUploadCloud} 
          title="Uploaded Prescription" 
          time="2h ago" 
          colorClass="bg-emerald-100 text-emerald-600" 
        />
        <ActivityItem 
          icon={BsQrCode} 
          title="Generated QR Code" 
          time="5h ago" 
          colorClass="bg-teal-100 text-teal-600" 
        />
        <ActivityItem 
          icon={FiShare2} 
          title="Shared Lab Report" 
          time="Yesterday" 
          colorClass="bg-blue-100 text-blue-600" 
        />
        <ActivityItem 
          icon={FiEdit2} 
          title="Updated Profile Info" 
          time="3 days ago" 
          colorClass="bg-purple-100 text-purple-600" 
        />
      </div>
    </div>
  );
};

export default RecentActivity;
