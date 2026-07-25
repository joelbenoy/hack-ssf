import React from 'react';
import { FiUploadCloud, FiCheck } from 'react-icons/fi';

const events = [
  { id: 1, action: 'Prescription Uploaded', time: '20 Jul 2026', icon: FiUploadCloud, color: 'text-blue-500', bg: 'bg-blue-50' },
  { id: 2, action: 'Blood Test Added', time: '18 Jul 2026', icon: FiUploadCloud, color: 'text-teal-500', bg: 'bg-teal-50' },
  { id: 3, action: 'MRI Uploaded', time: '15 Jul 2026', icon: FiUploadCloud, color: 'text-purple-500', bg: 'bg-purple-50' },
  { id: 4, action: 'Hospital Bill Uploaded', time: '10 Jul 2026', icon: FiCheck, color: 'text-green-500', bg: 'bg-green-50' },
];

const Timeline = () => {
  return (
    <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm mb-6">
      <h3 className="text-lg font-bold text-slate-800 mb-6">Document History</h3>
      
      <div className="relative border-l-2 border-slate-100 ml-4 space-y-6 pb-2">
        {events.map((event) => (
          <div key={event.id} className="relative pl-6 group">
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

export default Timeline;
