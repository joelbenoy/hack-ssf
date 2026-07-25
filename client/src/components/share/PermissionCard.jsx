import React from 'react';

const permissions = [
  { id: 'readOnly', label: 'Read Only' },
  { id: 'download', label: 'Download Allowed' },
  { id: 'hidePersonal', label: 'Hide Personal Details' },
  { id: 'multipleViews', label: 'Allow Multiple Views' },
  { id: 'password', label: 'Password Protected' },
];

const PermissionCard = ({ settings, toggleSetting }) => {
  return (
    <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm">
      <h3 className="text-lg font-bold text-slate-800 mb-4">Access Permissions</h3>
      
      <div className="space-y-4">
        {permissions.map((perm) => {
          const isActive = settings[perm.id];
          return (
            <div key={perm.id} className="flex items-center justify-between">
              <span className="text-sm font-semibold text-slate-700">{perm.label}</span>
              
              <button
                onClick={() => toggleSetting(perm.id)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ${
                  isActive ? 'bg-blue-600' : 'bg-slate-200'
                }`}
              >
                <span className="sr-only">Toggle {perm.label}</span>
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    isActive ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default PermissionCard;
