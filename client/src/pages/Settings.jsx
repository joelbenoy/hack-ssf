import React, { useState } from 'react';
import SettingsSidebar from '../components/settings/SettingsSidebar';
import ThemeSettings from '../components/settings/ThemeSettings';
import NotificationSettings from '../components/settings/NotificationSettings';
import PrivacySettings from '../components/settings/PrivacySettings';
import SecuritySettings from '../components/settings/SecuritySettings';
import ConnectedAccounts from '../components/settings/ConnectedAccounts';
import StorageCard from '../components/settings/StorageCard';
import DataManagement from '../components/settings/DataManagement';
import AboutCard from '../components/settings/AboutCard';
import SettingsQuickActions from '../components/settings/SettingsQuickActions';

const Settings = () => {
  const [activeTab, setActiveTab] = useState('general');

  const renderContent = () => {
    switch (activeTab) {
      case 'general':
      case 'appearance':
      case 'language':
        return <ThemeSettings />;
      case 'notifications':
        return <NotificationSettings />;
      case 'privacy':
        return <PrivacySettings />;
      case 'security':
        return <SecuritySettings />;
      case 'connected':
        return <ConnectedAccounts />;
      case 'storage':
        return <StorageCard />;
      case 'data':
        return <DataManagement />;
      case 'about':
        return <AboutCard />;
      default:
        return <ThemeSettings />;
    }
  };

  return (
    <div className="max-w-7xl mx-auto pb-24 font-sans">
      
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight mb-2">Settings</h1>
        <p className="text-slate-500 max-w-2xl">Manage your account, security, notifications, and application preferences.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Navigation Sidebar */}
        <div className="lg:col-span-3">
          <div className="sticky top-6">
            <SettingsSidebar activeTab={activeTab} setActiveTab={setActiveTab} />
          </div>
        </div>

        {/* Right Content Area */}
        <div className="lg:col-span-6">
          {renderContent()}
        </div>

        {/* Far Right Quick Actions (Desktop only) */}
        <div className="hidden lg:block lg:col-span-3">
          <div className="sticky top-6">
            <SettingsQuickActions />
          </div>
        </div>

      </div>
      
      {/* Mobile/Tablet Quick Actions */}
      <div className="mt-8 lg:hidden">
        <SettingsQuickActions />
      </div>

    </div>
  );
};

export default Settings;
