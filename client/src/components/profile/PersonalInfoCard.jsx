import React from 'react';
import { FiUser, FiMail, FiPhone, FiCalendar, FiMapPin, FiFlag } from 'react-icons/fi';

const InfoField = ({ icon: Icon, label, value }) => (
  <div className="flex items-start gap-3 p-3 bg-slate-50 hover:bg-slate-100 rounded-xl transition-colors border border-slate-100">
    <Icon className="text-slate-400 mt-0.5 shrink-0" />
    <div>
      <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-0.5">{label}</p>
      <p className="text-sm font-bold text-slate-700">{value}</p>
    </div>
  </div>
);

const PersonalInfoCard = () => {
  return (
    <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm mb-6">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xl font-bold text-slate-800">Personal Information</h3>
        <button className="text-sm font-bold text-blue-600 hover:text-blue-700">Edit</button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <InfoField icon={FiUser} label="Full Name" value="Muhammed Hisham" />
        <InfoField icon={FiMail} label="Email Address" value="hisham@example.com" />
        <InfoField icon={FiPhone} label="Phone Number" value="+1 (555) 123-4567" />
        <InfoField icon={FiCalendar} label="Date of Birth" value="15 August 1994" />
        <InfoField icon={FiUser} label="Gender" value="Male" />
        <InfoField icon={FiFlag} label="Nationality" value="American" />
        
        <div className="md:col-span-2 flex items-start gap-3 p-3 bg-slate-50 hover:bg-slate-100 rounded-xl transition-colors border border-slate-100">
          <FiMapPin className="text-slate-400 mt-0.5 shrink-0" />
          <div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-0.5">Address</p>
            <p className="text-sm font-bold text-slate-700">123 Health Avenue, Med City, NY 10001, United States</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PersonalInfoCard;
