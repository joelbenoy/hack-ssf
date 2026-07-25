import React from 'react';
import { FiShield, FiSmartphone, FiKey, FiDownload } from 'react-icons/fi';

const SecuritySetting = ({ icon: Icon, title, description, actionText, isDanger }) => (
  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 border-b border-slate-100 last:border-0 hover:bg-slate-50 transition-colors">
    <div className="flex items-start gap-4">
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${isDanger ? 'bg-red-50 text-red-500' : 'bg-slate-100 text-slate-500'}`}>
        <Icon className="text-xl" />
      </div>
      <div>
        <h4 className="text-sm font-bold text-slate-800">{title}</h4>
        <p className="text-xs font-medium text-slate-500 mt-0.5 max-w-sm">{description}</p>
      </div>
    </div>
    <button className={`px-4 py-2 rounded-xl text-sm font-bold whitespace-nowrap transition-colors ${
      isDanger 
        ? 'bg-red-50 hover:bg-red-100 text-red-600 border border-red-200' 
        : 'bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 shadow-sm'
    }`}>
      {actionText}
    </button>
  </div>
);

const SecurityCard = () => {
  return (
    <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm mb-6">
      <h3 className="text-lg font-bold text-slate-800 mb-6">Privacy & Security</h3>
      
      <div className="border border-slate-200 rounded-2xl overflow-hidden">
        <SecuritySetting 
          icon={FiKey}
          title="Two-Step Verification"
          description="Add an extra layer of security to your account using Google Authenticator."
          actionText="Enable 2FA"
        />
        <SecuritySetting 
          icon={FiSmartphone}
          title="Connected Devices"
          description="Manage the devices that are currently logged into your MediVault account."
          actionText="Manage Devices"
        />
        <SecuritySetting 
          icon={FiShield}
          title="Privacy Settings"
          description="Control who can search for your profile and view your basic information."
          actionText="Review Settings"
        />
        <SecuritySetting 
          icon={FiDownload}
          title="Download My Data"
          description="Export an encrypted archive of all your medical records and account data."
          actionText="Request Export"
        />
      </div>
    </div>
  );
};

export default SecurityCard;
