import React from 'react';
import { 
  FiSettings, FiBell, FiShield, FiLock, 
  FiLayout, FiGlobe, FiLink, FiHardDrive, 
  FiDatabase, FiInfo
} from 'react-icons/fi';

const menuItems = [
  { id: 'general', label: 'General', icon: FiSettings },
  { id: 'appearance', label: 'Appearance', icon: FiLayout },
  { id: 'language', label: 'Language & Region', icon: FiGlobe },
  { id: 'notifications', label: 'Notifications', icon: FiBell },
  { id: 'privacy', label: 'Privacy', icon: FiShield },
  { id: 'security', label: 'Security', icon: FiLock },
  { id: 'connected', label: 'Connected Services', icon: FiLink },
  { id: 'storage', label: 'Storage', icon: FiHardDrive },
  { id: 'data', label: 'Data Management', icon: FiDatabase },
  { id: 'about', label: 'About', icon: FiInfo },
];

const SettingsSidebar = ({ activeTab, setActiveTab }) => {
  return (
    <div className="bg-white rounded-3xl border border-slate-200 p-4 shadow-sm flex flex-row lg:flex-col overflow-x-auto lg:overflow-visible scrollbar-hide gap-2">
      {menuItems.map((item) => {
        const Icon = item.icon;
        const isActive = activeTab === item.id;
        
        return (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all whitespace-nowrap lg:whitespace-normal text-left ${
              isActive 
                ? 'bg-slate-900 text-white shadow-md' 
                : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
            }`}
          >
            <Icon className={`text-lg shrink-0 ${isActive ? 'text-blue-400' : 'text-slate-400'}`} />
            <span className="font-bold text-sm">{item.label}</span>
          </button>
        );
      })}
    </div>
  );
};

export default SettingsSidebar;
