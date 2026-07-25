import React from 'react';
import { FiFilePlus, FiShare2, FiEdit2 } from 'react-icons/fi';

const activities = [
  { id: 1, title: 'Prescription Uploaded', time: '2 hours ago', icon: FiFilePlus, color: 'text-blue-500', bg: 'bg-blue-50' },
  { id: 2, title: 'Blood Report Added', time: 'Yesterday', icon: FiFilePlus, color: 'text-teal-500', bg: 'bg-teal-50' },
  { id: 3, title: 'MRI Scan Shared', time: '3 days ago', icon: FiShare2, color: 'text-green-500', bg: 'bg-green-50' },
  { id: 4, title: 'Insurance Updated', time: '1 week ago', icon: FiEdit2, color: 'text-purple-500', bg: 'bg-purple-50' },
];

const ActivityTimeline = () => {
  return (
    <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm mt-8">
      <h3 className="text-lg font-bold text-slate-800 mb-6">Recent Activity</h3>
      
      <div className="relative border-l-2 border-slate-100 ml-4 space-y-6 pb-2">
        {activities.map((activity, index) => (
          <div key={activity.id} className="relative pl-6 group">
            {/* Timeline Dot */}
            <div className={`absolute -left-[17px] top-1 w-8 h-8 rounded-full flex items-center justify-center border-4 border-white ${activity.bg} ${activity.color} shadow-sm group-hover:scale-110 transition-transform`}>
              <activity.icon className="text-sm" />
            </div>
            
            <div>
              <h4 className="text-sm font-semibold text-slate-700">{activity.title}</h4>
              <p className="text-xs text-slate-400 mt-0.5">{activity.time}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ActivityTimeline;
