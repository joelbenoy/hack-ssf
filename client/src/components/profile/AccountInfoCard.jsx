import React from 'react';
import { FcGoogle } from 'react-icons/fc';
import { FiHardDrive, FiFileText, FiClock, FiStar } from 'react-icons/fi';

const StatRow = ({ icon: Icon, label, value, subtext }) => (
  <div className="flex items-center justify-between p-3 border-b border-slate-100 last:border-0 hover:bg-slate-50 transition-colors rounded-xl">
    <div className="flex items-center gap-3">
      <div className="w-8 h-8 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-slate-500 shadow-sm">
        <Icon />
      </div>
      <div>
        <p className="text-sm font-bold text-slate-700">{label}</p>
        {subtext && <p className="text-xs font-medium text-slate-400">{subtext}</p>}
      </div>
    </div>
    <span className="text-sm font-bold text-slate-800">{value}</span>
  </div>
);

const AccountInfoCard = () => {
  return (
    <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm mb-6">
      <h3 className="text-lg font-bold text-slate-800 mb-6">Account Information</h3>
      
      <div className="flex items-center justify-between p-4 bg-slate-50 border border-slate-200 rounded-2xl mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm border border-slate-100">
            <FcGoogle className="text-xl" />
          </div>
          <div>
            <p className="text-sm font-bold text-slate-800">Google Account Linked</p>
            <p className="text-xs font-medium text-slate-500">hisham@example.com</p>
          </div>
        </div>
        <span className="bg-green-100 text-green-700 px-3 py-1 rounded-lg text-xs font-bold uppercase tracking-wider">Connected</span>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
        <StatRow icon={FiHardDrive} label="Storage Used" value="1.2 GB" subtext="of 15 GB free plan" />
        <StatRow icon={FiFileText} label="Records Uploaded" value="42 Documents" />
        <StatRow icon={FiClock} label="Last Login" value="Today, 10:45 AM" />
        <StatRow icon={FiStar} label="Account Type" value="Premium (Hackathon)" />
      </div>
    </div>
  );
};

export default AccountInfoCard;
