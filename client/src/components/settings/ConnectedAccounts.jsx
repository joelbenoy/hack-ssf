import React from 'react';
import { FcGoogle } from 'react-icons/fc';
import { FaTelegramPlane } from 'react-icons/fa';
import { FiCloud, FiPlus } from 'react-icons/fi';

const IntegrationCard = ({ icon, title, description, isConnected, actionText }) => (
  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 bg-slate-50 border border-slate-100 rounded-2xl">
    <div className="flex items-center gap-4">
      <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm border border-slate-100 shrink-0 text-2xl">
        {icon}
      </div>
      <div>
        <div className="flex items-center gap-2">
          <h4 className="text-sm font-bold text-slate-800">{title}</h4>
          {isConnected && <span className="bg-green-100 text-green-700 text-[10px] px-2 py-0.5 rounded uppercase font-bold tracking-wider">Connected</span>}
        </div>
        <p className="text-xs font-medium text-slate-500 mt-0.5">{description}</p>
      </div>
    </div>
    <button className={`px-4 py-2 rounded-xl text-sm font-bold whitespace-nowrap transition-colors border ${
      isConnected 
        ? 'bg-white border-slate-200 text-slate-600 hover:bg-slate-100' 
        : 'bg-blue-50 border-blue-100 text-blue-600 hover:bg-blue-100'
    }`}>
      {isConnected ? 'Manage' : actionText || 'Connect'}
    </button>
  </div>
);

const ConnectedAccounts = () => {
  return (
    <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm animate-in fade-in duration-300">
      <h2 className="text-xl font-bold text-slate-800 mb-2">Connected Services</h2>
      <p className="text-slate-500 text-sm mb-6">Manage external integrations and bot connections.</p>
      
      <div className="space-y-4">
        <IntegrationCard 
          icon={<FcGoogle />}
          title="Google Account"
          description="Used for secure authentication and login."
          isConnected={true}
        />
        <IntegrationCard 
          icon={<FaTelegramPlane className="text-blue-500" />}
          title="Telegram Bot"
          description="Upload medical records directly via Telegram."
          isConnected={false}
          actionText="Link Bot"
        />
        <IntegrationCard 
          icon={<FiCloud className="text-slate-600" />}
          title="Google Drive Backup"
          description="Automatically backup your encrypted vault to Drive."
          isConnected={false}
        />
        
        <button className="w-full flex items-center justify-center gap-2 p-4 border-2 border-dashed border-slate-200 rounded-2xl text-slate-400 hover:text-blue-600 hover:border-blue-300 hover:bg-blue-50 transition-all font-bold text-sm">
          <FiPlus /> Explore More Integrations
        </button>
      </div>
    </div>
  );
};

export default ConnectedAccounts;
