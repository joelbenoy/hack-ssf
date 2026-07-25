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

const PrivacySettings = () => {
  return (
    <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm animate-in fade-in duration-300">
      <h2 className="text-xl font-bold text-slate-800 mb-6">Privacy Controls</h2>
      
      <div className="mb-8">
        <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-2">Profile Visibility</h3>
        <div className="bg-slate-50 border border-slate-100 rounded-2xl px-4">
          <Toggle label="Discoverable Profile" description="Allow doctors to find your profile using your phone number." active={false} />
          <Toggle label="Hide Personal Information" description="Mask your DOB, phone, and email in shared views by default." active={true} />
          <Toggle label="Hide Emergency Contacts" description="Do not show emergency contacts to unauthorized viewers." active={true} />
        </div>
      </div>

      <div className="mb-8">
        <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-2">Sharing Defaults</h3>
        <div className="bg-slate-50 border border-slate-100 rounded-2xl px-4">
          <Toggle label="Allow QR Sharing" description="Enable the generation of temporary QR codes for records." active={true} />
          <Toggle label="Allow Document Download" description="Let viewers download PDFs instead of just viewing them." active={false} />
          <Toggle label="Auto-Expire Links" description="Force all created sharing links to expire within 24 hours." active={true} />
        </div>
      </div>

      <div>
        <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-2">Session Management</h3>
        <div className="bg-slate-50 border border-slate-100 rounded-2xl px-4 p-4">
          <div className="flex justify-between items-center">
            <div>
              <h4 className="text-sm font-bold text-slate-800">Auto Logout (Session Timeout)</h4>
              <p className="text-xs text-slate-500 mt-1 font-medium">Log out automatically after a period of inactivity.</p>
            </div>
            <select className="bg-white border border-slate-200 text-sm font-bold text-slate-700 rounded-xl px-3 py-2 outline-none">
              <option>15 Minutes</option>
              <option>30 Minutes</option>
              <option>1 Hour</option>
              <option>Never</option>
            </select>
          </div>
        </div>
      </div>
      
    </div>
  );
};

export default PrivacySettings;
