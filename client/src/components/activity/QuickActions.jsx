import React from 'react';
import { FiUploadCloud, FiFolder, FiShare2 } from 'react-icons/fi';
import { BsQrCode } from 'react-icons/bs';
import { useNavigate } from 'react-router-dom';

const QuickActionCard = ({ icon: Icon, title, colorClass, path }) => {
  const navigate = useNavigate();
  return (
    <button 
      onClick={() => navigate(path)}
      className={`p-4 rounded-2xl border ${colorClass} flex flex-col items-center justify-center text-center transition-all duration-300 hover:shadow-md hover:-translate-y-1 w-full`}
    >
      <Icon className="text-2xl mb-2" />
      <span className="text-xs font-bold leading-tight">{title}</span>
    </button>
  );
};

const QuickActions = () => {
  return (
    <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm">
      <h3 className="text-lg font-bold text-slate-800 mb-4">Quick Actions</h3>
      <div className="grid grid-cols-2 gap-3">
        <QuickActionCard 
          icon={FiUploadCloud} 
          title="Upload Record" 
          colorClass="bg-emerald-50 text-emerald-700 border-emerald-100 hover:bg-emerald-100" 
          path="/dashboard/upload"
        />
        <QuickActionCard 
          icon={FiFolder} 
          title="My Records" 
          colorClass="bg-blue-50 text-blue-700 border-blue-100 hover:bg-blue-100" 
          path="/dashboard/records"
        />
        <QuickActionCard 
          icon={FiShare2} 
          title="Share Center" 
          colorClass="bg-purple-50 text-purple-700 border-purple-100 hover:bg-purple-100" 
          path="/dashboard/share"
        />
        <QuickActionCard 
          icon={BsQrCode} 
          title="Generate QR" 
          colorClass="bg-teal-50 text-teal-700 border-teal-100 hover:bg-teal-100" 
          path="/dashboard/share"
        />
      </div>
    </div>
  );
};

export default QuickActions;
