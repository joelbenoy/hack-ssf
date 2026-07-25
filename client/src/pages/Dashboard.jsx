import React from 'react';
import { FiFileText, FiDroplet, FiActivity, FiLink } from 'react-icons/fi';
import HeroSection from '../components/dashboard/HeroSection';
import StatCard from '../components/dashboard/StatCard';
import RecentRecords from '../components/dashboard/RecentRecords';
import CategoriesGrid from '../components/dashboard/CategoriesGrid';
import HealthTimeline from '../components/dashboard/HealthTimeline';
import QuickActions from '../components/dashboard/QuickActions';
import SharePreview from '../components/dashboard/SharePreview';
import ActivityFeed from '../components/dashboard/ActivityFeed';
import HealthSnapshot from '../components/dashboard/HealthSnapshot';
import FloatingUpload from '../components/dashboard/FloatingUpload';

const Dashboard = () => {
  return (
    <div className="max-w-7xl mx-auto pb-12">
      <HeroSection />
      
      {/* Stats Cards Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard title="Total Records" count="142" icon={FiFileText} trend="+12%" isPositive={true} colorClass="text-blue-600 bg-blue-100" />
        <StatCard title="Prescriptions" count="42" icon={FiDroplet} trend="+5%" isPositive={true} colorClass="text-teal-600 bg-teal-100" />
        <StatCard title="Lab Reports" count="18" icon={FiActivity} trend="-2%" isPositive={false} colorClass="text-purple-600 bg-purple-100" />
        <StatCard title="Active Share Links" count="2" icon={FiLink} trend="Stable" isPositive={true} colorClass="text-green-600 bg-green-100" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column (Main Content) */}
        <div className="lg:col-span-2 space-y-8">
          <HealthSnapshot />
          <QuickActions />
          <RecentRecords />
          <CategoriesGrid />
        </div>
        
        {/* Right Column (Sidebar Content) */}
        <div className="space-y-8">
          <SharePreview />
          <ActivityFeed />
          <HealthTimeline />
        </div>
      </div>
      
      <FloatingUpload />
    </div>
  );
};

export default Dashboard;
