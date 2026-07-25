import React from 'react';
import { FiExternalLink } from 'react-icons/fi';
import { BsHeartPulse } from 'react-icons/bs';

const LinkRow = ({ title }) => (
  <button className="flex items-center justify-between w-full p-4 border-b border-slate-100 last:border-0 hover:bg-slate-50 transition-colors">
    <span className="text-sm font-bold text-slate-700">{title}</span>
    <FiExternalLink className="text-slate-400" />
  </button>
);

const AboutCard = () => {
  return (
    <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm animate-in fade-in duration-300">
      <div className="flex flex-col items-center justify-center py-6 mb-4">
        <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center text-white text-3xl mb-4 shadow-lg shadow-blue-500/30">
          <BsHeartPulse />
        </div>
        <h2 className="text-xl font-bold text-slate-800">MediVault Chat</h2>
        <p className="text-sm font-medium text-slate-500 mt-1">Version 1.0.0 (Build 2026.07)</p>
      </div>
      
      <div className="border border-slate-200 rounded-2xl overflow-hidden">
        <LinkRow title="Privacy Policy" />
        <LinkRow title="Terms of Service" />
        <LinkRow title="Help Center & FAQs" />
        <LinkRow title="Contact Support" />
      </div>

      <div className="mt-8 text-center">
        <p className="text-xs text-slate-400 font-medium">
          Built with care for patient privacy. <br/>
          © 2026 MediVault. All rights reserved.
        </p>
      </div>
    </div>
  );
};

export default AboutCard;
