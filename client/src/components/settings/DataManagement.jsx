import React from 'react';
import { FiDownload, FiTrash2, FiDatabase, FiCloudDrizzle } from 'react-icons/fi';

const DataAction = ({ icon: Icon, title, description, actionText, isDanger }) => (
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

const DataManagement = () => {
  return (
    <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm animate-in fade-in duration-300">
      <h2 className="text-xl font-bold text-slate-800 mb-6">Data Management</h2>
      
      <div className="border border-slate-200 rounded-2xl overflow-hidden">
        <DataAction 
          icon={FiDatabase}
          title="Export Account Data"
          description="Download a machine-readable copy (JSON) of all your account settings and metadata."
          actionText="Export JSON"
        />
        <DataAction 
          icon={FiDownload}
          title="Download Medical Records"
          description="Download a zipped archive containing all your PDFs, images, and documents."
          actionText="Download Archive"
        />
        <DataAction 
          icon={FiCloudDrizzle}
          title="Backup Settings"
          description="Configure automatic encrypted backups to your connected cloud storage."
          actionText="Configure"
        />
        <DataAction 
          icon={FiTrash2}
          title="Delete Account"
          description="Permanently delete your account and securely erase all medical data from our servers. This action cannot be undone."
          actionText="Delete Account"
          isDanger={true}
        />
      </div>
    </div>
  );
};

export default DataManagement;
