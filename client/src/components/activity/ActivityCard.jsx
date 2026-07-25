import React from 'react';
import { FiUploadCloud, FiShare2, FiDownload, FiEye, FiTrash2 } from 'react-icons/fi';
import { BsQrCode } from 'react-icons/bs';

const iconMap = {
  'Uploaded': { icon: FiUploadCloud, bg: 'bg-emerald-50', color: 'text-emerald-600', border: 'border-emerald-100' },
  'Shared': { icon: FiShare2, bg: 'bg-blue-50', color: 'text-blue-600', border: 'border-blue-100' },
  'Downloaded': { icon: FiDownload, bg: 'bg-amber-50', color: 'text-amber-600', border: 'border-amber-100' },
  'Viewed': { icon: FiEye, bg: 'bg-purple-50', color: 'text-purple-600', border: 'border-purple-100' },
  'QR Generated': { icon: BsQrCode, bg: 'bg-teal-50', color: 'text-teal-600', border: 'border-teal-100' },
  'Deleted': { icon: FiTrash2, bg: 'bg-red-50', color: 'text-red-600', border: 'border-red-100' },
};

const ActivityCard = ({ activity, onClick }) => {
  const styling = iconMap[activity.type] || iconMap['Uploaded'];
  const Icon = styling.icon;

  return (
    <div 
      onClick={() => onClick(activity)}
      className="relative pl-8 sm:pl-12 group cursor-pointer"
    >
      {/* Timeline Line & Dot */}
      <div className="absolute left-0 top-0 bottom-0 w-px bg-slate-200 group-last:bg-transparent"></div>
      <div className={`absolute -left-[15px] sm:-left-[19px] top-2 w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center border-4 border-slate-50 ${styling.bg} ${styling.color} shadow-sm group-hover:scale-110 transition-transform duration-300 z-10`}>
        <Icon className="text-sm sm:text-lg" />
      </div>

      {/* Card Content */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-sm hover:shadow-md hover:border-slate-300 transition-all duration-300 mb-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
          <div className="flex items-center gap-2">
            <span className="font-bold text-slate-800">{activity.type}</span>
            <span className="text-slate-400">•</span>
            <span className="text-sm font-semibold text-slate-600 truncate max-w-[150px] sm:max-w-[300px]">{activity.document}</span>
          </div>
          <div className="flex flex-col sm:items-end">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">{activity.date}</span>
            <span className="text-xs font-medium text-slate-400">{activity.time}</span>
          </div>
        </div>

        <p className="text-sm text-slate-500 mb-3">{activity.description}</p>
        
        <div className="flex items-center gap-2 mt-2">
          {activity.category && (
            <span className="bg-slate-100 text-slate-600 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md border border-slate-200">
              {activity.category}
            </span>
          )}
          {activity.status && (
            <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md border ${
              activity.status === 'Completed' ? 'bg-green-50 text-green-600 border-green-200' : 'bg-amber-50 text-amber-600 border-amber-200'
            }`}>
              {activity.status}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default ActivityCard;
