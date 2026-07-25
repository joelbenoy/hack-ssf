import React from 'react';
import { FiUploadCloud, FiShare2, FiDownload } from 'react-icons/fi';
import { BsQrCode } from 'react-icons/bs';
import { useNavigate } from 'react-router-dom';

const actions = [
  { name: 'Upload Record', icon: FiUploadCloud, color: 'text-blue-600', bg: 'bg-blue-50', hover: 'hover:bg-blue-600 hover:text-white hover:border-blue-600', action: '/dashboard/upload' },
  { name: 'Generate QR', icon: BsQrCode, color: 'text-teal-600', bg: 'bg-teal-50', hover: 'hover:bg-teal-600 hover:text-white hover:border-teal-600', action: '#' },
  { name: 'Share Category', icon: FiShare2, color: 'text-purple-600', bg: 'bg-purple-50', hover: 'hover:bg-purple-600 hover:text-white hover:border-purple-600', action: '#' },
  { name: 'Export Records', icon: FiDownload, color: 'text-emerald-600', bg: 'bg-emerald-50', hover: 'hover:bg-emerald-600 hover:text-white hover:border-emerald-600', action: '#' },
];

const QuickActions = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm">
      <h3 className="text-lg font-bold text-slate-800 mb-4">Quick Actions</h3>
      <div className="grid grid-cols-2 gap-3">
        {actions.map((action, idx) => (
          <button
            key={idx}
            onClick={() => action.action !== '#' && navigate(action.action)}
            className={`flex flex-col items-center justify-center p-4 rounded-2xl border border-slate-100 transition-all duration-300 group ${action.hover}`}
          >
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-2 transition-colors ${action.bg} ${action.color} group-hover:bg-white/20 group-hover:text-white`}>
              <action.icon className="text-lg" />
            </div>
            <span className="text-xs font-semibold text-slate-700 text-center group-hover:text-white transition-colors">
              {action.name}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default QuickActions;
