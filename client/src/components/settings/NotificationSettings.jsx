import React from 'react';

const Toggle = ({ label, description, active }) => (
  <div className="flex items-start justify-between py-4 border-b border-slate-100 last:border-0 group">
    <div className="pr-4">
      <h4 className="text-sm font-bold text-slate-800">{label}</h4>
      {description && <p className="text-xs text-slate-500 mt-1 font-medium">{description}</p>}
    </div>
    <button className={`relative w-12 h-6 rounded-full transition-colors shrink-0 ${active ? 'bg-blue-600' : 'bg-slate-200'}`}>
      <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-transform ${active ? 'left-7' : 'left-1'}`}></div>
    </button>
  </div>
);

const NotificationSettings = () => {
  return (
    <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm animate-in fade-in duration-300">
      <h2 className="text-xl font-bold text-slate-800 mb-6">Notifications</h2>
      
      <div className="mb-8">
        <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-2">Delivery Methods</h3>
        <div className="bg-slate-50 border border-slate-100 rounded-2xl px-4">
          <Toggle label="Push Notifications" description="Receive alerts directly on your device." active={true} />
          <Toggle label="Email Notifications" description="Receive a daily digest and important alerts via email." active={false} />
        </div>
      </div>

      <div>
        <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-2">Alert Types</h3>
        <div className="bg-slate-50 border border-slate-100 rounded-2xl px-4">
          <Toggle label="Document Uploads" description="Notify me when a new document is successfully processed." active={true} />
          <Toggle label="QR Share Alerts" description="Alert me instantly when someone scans my QR code." active={true} />
          <Toggle label="Security Alerts" description="Crucial notifications about new logins or unusual activity." active={true} />
          <Toggle label="Weekly Health Summary" description="A weekly wrap-up of your added records and metrics." active={false} />
          <Toggle label="Reminders" description="Notifications to complete your profile or update emergency contacts." active={true} />
        </div>
      </div>
      
    </div>
  );
};

export default NotificationSettings;
