import React from 'react';
import { FiMonitor, FiSun, FiMoon, FiClock, FiCalendar } from 'react-icons/fi';

const OptionCard = ({ icon: Icon, title, active }) => (
  <button className={`flex flex-col items-center justify-center p-4 rounded-2xl border-2 transition-all ${
    active ? 'border-blue-600 bg-blue-50/50' : 'border-slate-100 bg-white hover:border-slate-200 hover:bg-slate-50'
  }`}>
    <Icon className={`text-2xl mb-2 ${active ? 'text-blue-600' : 'text-slate-400'}`} />
    <span className={`text-sm font-bold ${active ? 'text-blue-700' : 'text-slate-600'}`}>{title}</span>
  </button>
);

const ThemeSettings = () => {
  return (
    <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm animate-in fade-in duration-300">
      <h2 className="text-xl font-bold text-slate-800 mb-6">Appearance & General</h2>
      
      <div className="mb-8">
        <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-4">Theme Preference</h3>
        <div className="grid grid-cols-3 gap-4">
          <OptionCard icon={FiSun} title="Light" active={true} />
          <OptionCard icon={FiMoon} title="Dark" active={false} />
          <OptionCard icon={FiMonitor} title="System" active={false} />
        </div>
      </div>

      <div className="mb-8">
        <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-4">Date & Time</h3>
        <div className="space-y-4">
          
          <div className="flex items-center justify-between p-4 bg-slate-50 border border-slate-100 rounded-2xl">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-slate-400 shadow-sm">
                <FiClock />
              </div>
              <div>
                <p className="text-sm font-bold text-slate-700">Time Zone</p>
                <p className="text-xs font-medium text-slate-500">Asia/Kolkata (IST)</p>
              </div>
            </div>
            <button className="text-sm font-bold text-blue-600 hover:text-blue-700">Change</button>
          </div>

          <div className="flex items-center justify-between p-4 bg-slate-50 border border-slate-100 rounded-2xl">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-slate-400 shadow-sm">
                <FiCalendar />
              </div>
              <div>
                <p className="text-sm font-bold text-slate-700">Date Format</p>
                <p className="text-xs font-medium text-slate-500">DD/MM/YYYY</p>
              </div>
            </div>
            <button className="text-sm font-bold text-blue-600 hover:text-blue-700">Change</button>
          </div>

        </div>
      </div>
      
    </div>
  );
};

export default ThemeSettings;
