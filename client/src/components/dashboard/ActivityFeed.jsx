import React from 'react';
import { FiUpload, FiShare2, FiAlertCircle, FiEye } from 'react-icons/fi';
import { BsQrCode } from 'react-icons/bs';

const activities = [
  { id: 1, action: 'Uploaded Blood Test', time: '10 mins ago', icon: FiUpload, color: 'text-blue-500 bg-blue-50' },
  { id: 2, action: 'Generated QR', time: '2 hours ago', icon: BsQrCode, color: 'text-purple-500 bg-purple-50' },
  { id: 3, action: 'Shared Prescription', time: 'Yesterday, 14:20', icon: FiShare2, color: 'text-teal-500 bg-teal-50' },
  { id: 4, action: 'Upload Rejected', time: 'Yesterday, 09:15', icon: FiAlertCircle, color: 'text-red-500 bg-red-50' },
  { id: 5, action: 'Viewed Report', time: 'Jul 22, 11:30', icon: FiEye, color: 'text-gray-500 bg-gray-100' },
];

const ActivityFeed = () => {
  return (
    <div className="glass-card rounded-2xl p-6">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-bold text-gray-800">Activity Feed</h3>
        <button className="text-sm font-medium text-gray-500 hover:text-gray-800">View All</button>
      </div>
      
      <div className="space-y-4">
        {activities.map((activity) => (
          <div key={activity.id} className="flex items-center gap-4">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${activity.color}`}>
              <activity.icon />
            </div>
            <div className="flex-1 min-w-0 border-b border-gray-100 pb-4">
              <p className="text-sm font-semibold text-gray-800 truncate">{activity.action}</p>
              <p className="text-xs text-gray-500 mt-0.5">{activity.time}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ActivityFeed;
