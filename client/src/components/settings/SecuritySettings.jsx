import React from 'react';
import { FiShield, FiSmartphone, FiKey, FiLock, FiAlertTriangle } from 'react-icons/fi';
import { FcGoogle } from 'react-icons/fc';

const SecuritySettings = () => {
  return (
    <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm animate-in fade-in duration-300">
      <h2 className="text-xl font-bold text-slate-800 mb-6">Security & Authentication</h2>
      
      <div className="mb-8">
        <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-2">Authentication Provider</h3>
        <div className="flex items-center justify-between p-4 bg-slate-50 border border-slate-100 rounded-2xl">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm">
              <FcGoogle className="text-xl" />
            </div>
            <div>
              <p className="text-sm font-bold text-slate-800">Google Account Linked</p>
              <p className="text-xs font-medium text-slate-500">hisham@example.com</p>
            </div>
          </div>
          <span className="bg-green-100 text-green-700 px-3 py-1 rounded-lg text-xs font-bold uppercase tracking-wider">Connected</span>
        </div>
      </div>

      <div className="mb-8">
        <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-2">Additional Security</h3>
        <div className="bg-slate-50 border border-slate-100 rounded-2xl overflow-hidden">
          
          <div className="flex items-center justify-between p-4 border-b border-slate-100">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white border border-slate-200 rounded-xl flex items-center justify-center text-slate-400">
                <FiKey />
              </div>
              <div>
                <p className="text-sm font-bold text-slate-800">Two-Factor Authentication</p>
                <p className="text-xs font-medium text-slate-500">Not enabled</p>
              </div>
            </div>
            <button className="px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm font-bold text-slate-700 hover:bg-slate-50">Enable</button>
          </div>
          
          <div className="flex items-center justify-between p-4 border-b border-slate-100 opacity-50 cursor-not-allowed grayscale">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white border border-slate-200 rounded-xl flex items-center justify-center text-slate-400">
                <FiLock />
              </div>
              <div>
                <p className="text-sm font-bold text-slate-800">Change Password</p>
                <p className="text-xs font-medium text-slate-500">Managed by Google Auth</p>
              </div>
            </div>
            <button disabled className="px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm font-bold text-slate-400">Disabled</button>
          </div>
          
        </div>
      </div>

      <div>
        <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-2">Active Sessions</h3>
        <div className="bg-slate-50 border border-slate-100 rounded-2xl overflow-hidden p-4">
          
          <div className="flex items-start justify-between">
            <div className="flex items-start gap-3">
              <FiSmartphone className="text-blue-500 text-2xl mt-1" />
              <div>
                <p className="text-sm font-bold text-slate-800">Windows PC - Chrome</p>
                <p className="text-xs font-medium text-slate-500">Kochi, Kerala, India (IP: 192.168.1.1)</p>
                <p className="text-xs font-bold text-green-600 mt-1">Current Session</p>
              </div>
            </div>
          </div>
          
          <div className="mt-4 pt-4 border-t border-slate-200 flex justify-center">
            <button className="flex items-center gap-2 text-sm font-bold text-red-600 hover:text-red-700">
              <FiAlertTriangle /> Log out of all other devices
            </button>
          </div>

        </div>
      </div>
      
    </div>
  );
};

export default SecuritySettings;
