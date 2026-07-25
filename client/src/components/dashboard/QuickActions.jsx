import React from 'react';
import { FiUpload, FiSearch, FiHeart } from 'react-icons/fi';
import { BsQrCode } from 'react-icons/bs';

const actions = [
  { name: 'Upload Medical Record', icon: FiUpload, color: 'text-blue-600 bg-blue-50 border-blue-100 hover:bg-blue-100 hover:border-blue-200' },
  { name: 'Search Documents', icon: FiSearch, color: 'text-teal-600 bg-teal-50 border-teal-100 hover:bg-teal-100 hover:border-teal-200' },
  { name: 'Generate QR Share', icon: BsQrCode, color: 'text-purple-600 bg-purple-50 border-purple-100 hover:bg-purple-100 hover:border-purple-200' },
  { name: 'Emergency Health Card', icon: FiHeart, color: 'text-red-600 bg-red-50 border-red-100 hover:bg-red-100 hover:border-red-200' },
];

const QuickActions = () => {
  return (
    <div className="glass-card rounded-2xl p-6">
      <h3 className="text-lg font-bold text-gray-800 mb-6">Quick Actions</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {actions.map((action) => (
          <button 
            key={action.name}
            className={`flex items-center gap-4 p-4 rounded-xl border transition-all text-left group ${action.color}`}
          >
            <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
              <action.icon className="text-xl" />
            </div>
            <span className="font-semibold text-gray-800">{action.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default QuickActions;
