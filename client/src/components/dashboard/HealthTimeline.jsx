import React from 'react';
import { FiActivity, FiFileText, FiShield, FiArchive } from 'react-icons/fi';

const timelineEvents = [
  { id: 1, type: 'Blood Test', desc: 'Complete Hemogram', date: 'Jul 20, 2026', icon: FiActivity, color: 'bg-red-500' },
  { id: 2, type: 'Prescription', desc: 'Dr. Smith - Antibiotics', date: 'Jul 15, 2026', icon: FiFileText, color: 'bg-blue-500' },
  { id: 3, type: 'MRI Scan', desc: 'Lower Back', date: 'Jun 28, 2026', icon: FiActivity, color: 'bg-teal-500' },
  { id: 4, type: 'Vaccination', desc: 'Flu Shot 2026', date: 'May 10, 2026', icon: FiShield, color: 'bg-purple-500' },
  { id: 5, type: 'Hospital Bill', desc: 'City Hospital Admission', date: 'Apr 02, 2026', icon: FiArchive, color: 'bg-indigo-500' },
];

const HealthTimeline = () => {
  return (
    <div className="glass-card rounded-2xl p-6">
      <h3 className="text-lg font-bold text-gray-800 mb-6">Health Timeline</h3>
      
      <div className="relative">
        <div className="absolute left-6 top-2 bottom-2 w-0.5 bg-gray-200"></div>
        
        <div className="space-y-6">
          {timelineEvents.map((event, index) => (
            <div key={event.id} className="relative flex gap-4">
              <div className="absolute left-6 top-6 bottom-0 w-0.5 bg-gray-200 -ml-px z-0"></div>
              
              <div className={`relative z-10 w-12 h-12 rounded-full flex items-center justify-center shrink-0 border-4 border-white shadow-sm ${event.color} text-white`}>
                <event.icon />
              </div>
              
              <div className="flex-1 bg-gray-50 rounded-xl p-4 border border-gray-100 hover:border-gray-200 transition-colors">
                <div className="flex justify-between items-start mb-1">
                  <h4 className="font-semibold text-gray-800">{event.type}</h4>
                  <span className="text-xs font-medium text-gray-500 bg-white px-2 py-1 rounded-md border border-gray-100">{event.date}</span>
                </div>
                <p className="text-sm text-gray-600">{event.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HealthTimeline;
