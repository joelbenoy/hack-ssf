import React from 'react';
import { FiAward, FiUploadCloud, FiShield, FiCheckCircle } from 'react-icons/fi';
import { BsQrCode } from 'react-icons/bs';

const Badge = ({ icon: Icon, label, colorClass, active }) => (
  <div className={`flex flex-col items-center justify-center p-3 rounded-2xl border transition-all ${
    active ? `bg-white shadow-sm border-slate-200 ${colorClass}` : 'bg-slate-50 border-slate-100 text-slate-300 grayscale opacity-60'
  }`}>
    <div className={`w-12 h-12 rounded-full flex items-center justify-center text-xl mb-2 ${
      active ? colorClass.replace('text-', 'bg-').replace('500', '100').replace('600', '100') : 'bg-slate-100 text-slate-300'
    }`}>
      <Icon />
    </div>
    <span className="text-[10px] font-bold text-slate-600 text-center uppercase tracking-wider leading-tight">{label}</span>
  </div>
);

const Achievements = () => {
  return (
    <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm mb-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-bold text-slate-800">Achievements</h3>
        <span className="text-xs font-bold bg-blue-50 text-blue-600 px-2 py-1 rounded-md">4 Unlocked</span>
      </div>
      
      <div className="grid grid-cols-3 gap-3">
        <Badge icon={FiAward} label="First Upload" colorClass="text-amber-500" active={true} />
        <Badge icon={BsQrCode} label="QR Sharing" colorClass="text-blue-500" active={true} />
        <Badge icon={FiCheckCircle} label="Profile Verified" colorClass="text-emerald-500" active={true} />
        <Badge icon={FiShield} label="Secure Member" colorClass="text-purple-500" active={true} />
        <Badge icon={FiUploadCloud} label="100 Records" colorClass="text-slate-500" active={false} />
      </div>
    </div>
  );
};

export default Achievements;
