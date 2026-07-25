import React from 'react';
import { FiSave } from 'react-icons/fi';
import ProfileCard from '../components/profile/ProfileCard';
import CompletionCard from '../components/profile/CompletionCard';
import HealthSummary from '../components/profile/HealthSummary';
import Achievements from '../components/profile/Achievements';
import PersonalInfoCard from '../components/profile/PersonalInfoCard';
import MedicalInfoCard from '../components/profile/MedicalInfoCard';
import EmergencyContactCard from '../components/profile/EmergencyContactCard';
import AccountInfoCard from '../components/profile/AccountInfoCard';
import SecurityCard from '../components/profile/SecurityCard';
import RecentActivity from '../components/profile/RecentActivity';
import QuickActions from '../components/profile/QuickActions';

const Profile = () => {
  return (
    <div className="max-w-7xl mx-auto pb-24 font-sans relative">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight mb-2">My Profile</h1>
          <p className="text-slate-500 max-w-2xl">Manage your personal information and healthcare profile.</p>
        </div>
        <div className="hidden md:flex gap-3">
          <button className="px-5 py-2.5 bg-white border border-slate-200 text-slate-700 font-bold rounded-xl hover:bg-slate-50 shadow-sm transition-all">
            Edit Profile
          </button>
          <button className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 shadow-md transition-all hover:-translate-y-0.5">
            <FiSave /> Save Changes
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Identity & Highlights */}
        <div className="lg:col-span-4 flex flex-col">
          <div className="sticky top-6 flex flex-col">
            <ProfileCard />
            <CompletionCard />
            <HealthSummary />
            <Achievements />
          </div>
        </div>

        {/* Right Column: Detailed Information */}
        <div className="lg:col-span-8 flex flex-col">
          <PersonalInfoCard />
          <MedicalInfoCard />
          <EmergencyContactCard />
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <AccountInfoCard />
            <div className="flex flex-col">
              <RecentActivity />
              <QuickActions />
            </div>
          </div>
          
          <SecurityCard />
        </div>

      </div>

      {/* Mobile Sticky Save Button */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white/80 backdrop-blur-md border-t border-slate-200 md:hidden z-40 shadow-[0_-4px_20px_-10px_rgba(0,0,0,0.1)]">
        <button className="w-full flex items-center justify-center gap-2 py-3.5 bg-blue-600 text-white font-bold rounded-xl shadow-lg shadow-blue-500/20">
          <FiSave /> Save Changes
        </button>
      </div>

    </div>
  );
};

export default Profile;
