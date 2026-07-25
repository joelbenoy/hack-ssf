import React from 'react';
import { FiFolder, FiUploadCloud, FiShare2, FiActivity, FiSettings } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';

const ActionButton = ({ icon: Icon, label, path }) => {
  const navigate = useNavigate();
  return (
    <button 
      onClick={() => navigate(path)}
      className="flex flex-col items-center justify-center p-4 bg-white hover:bg-slate-50 border border-slate-200 rounded-2xl transition-all hover:shadow-md hover:-translate-y-1 group"
    >
      <div className="w-12 h-12 bg-slate-100 text-slate-600 group-hover:bg-blue-100 group-hover:text-blue-600 rounded-xl flex items-center justify-center text-xl mb-2 transition-colors">
        <Icon />
      </div>
      <span className="text-xs font-bold text-slate-700 text-center leading-tight">{label}</span>
    </button>
  );
};

const QuickActions = () => {
  return (
    <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm mb-6">
      <h3 className="text-lg font-bold text-slate-800 mb-4">Quick Actions</h3>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        <ActionButton icon={FiFolder} label="My Records" path="/dashboard/records" />
        <ActionButton icon={FiUploadCloud} label="Upload Record" path="/dashboard/upload" />
        <ActionButton icon={FiShare2} label="Share Center" path="/dashboard/share" />
        <ActionButton icon={FiActivity} label="Activity History" path="/dashboard/activity" />
        <ActionButton icon={FiSettings} label="Settings" path="/dashboard/profile" />
      </div>
    </div>
  );
};

export default QuickActions;
