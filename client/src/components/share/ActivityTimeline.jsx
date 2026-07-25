import React from 'react';
import { FiActivity, FiCopy, FiEye, FiClock, FiPlusCircle } from 'react-icons/fi';
import { BsQrCode } from 'react-icons/bs';

const events = [
  { id: 1, action: 'QR Generated for Apollo Hospital', time: '10 mins ago', icon: BsQrCode, color: 'text-blue-500', bg: 'bg-blue-50' },
  { id: 2, action: 'Link Copied for Aster Labs', time: '1 hour ago', icon: FiCopy, color: 'text-teal-500', bg: 'bg-teal-50' },
  { id: 3, action: 'Doctor Viewed Shared Records', time: 'Yesterday', icon: FiEye, color: 'text-purple-500', bg: 'bg-purple-50' },
  { id: 4, action: 'Share Link Expired', time: '2 days ago', icon: FiClock, color: 'text-red-500', bg: 'bg-red-50' },
  { id: 5, action: 'New Share Created', time: '1 week ago', icon: FiPlusCircle, color: 'text-green-500', bg: 'bg-green-50' },
];

const ActivityTimeline = () => {
  return (
    <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm">
      <div className="flex items-center gap-2 mb-6">
        <FiActivity className="text-slate-400" />
        <h3 className="text-lg font-bold text-slate-800">Recent Sharing Activity</h3>
      </div>
      
      <div className="relative border-l-2 border-slate-100 ml-4 space-y-6 pb-2">
        {events.map((event) => (
          <div key={event.id} className="relative pl-6 group">
            {/* Timeline Dot */}
            <div className={`absolute -left-[17px] top-1 w-8 h-8 rounded-full flex items-center justify-center border-4 border-white ${event.bg} ${event.color} shadow-sm group-hover:scale-110 transition-transform`}>
              <event.icon className="text-sm" />
            </div>
            
            <div>
              <h4 className="text-sm font-semibold text-slate-700">{event.action}</h4>
              <p className="text-xs text-slate-400 mt-0.5">{event.time}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ActivityTimeline;
