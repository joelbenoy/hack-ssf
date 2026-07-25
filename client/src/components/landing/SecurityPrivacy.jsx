import React from 'react';
import { FiLock, FiShield, FiKey } from 'react-icons/fi';

const SecurityPrivacy = () => {
  return (
    <section className="py-24 bg-slate-900 relative overflow-hidden" id="security">
      
      {/* Dark theme background effects */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[1000px] h-[500px] bg-gradient-to-b from-blue-900/50 to-transparent -z-10 rounded-full blur-3xl opacity-50"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight mb-6">
            Bank-level security for your <br/> most sensitive data.
          </h2>
          <p className="text-lg text-slate-400 font-medium">
            We employ modern encryption standards to ensure that your medical records are visible only to you and the healthcare professionals you explicitly authorize.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          
          <div className="bg-slate-800/50 backdrop-blur-md border border-slate-700 p-8 rounded-3xl hover:bg-slate-800 transition-colors">
            <div className="w-12 h-12 bg-blue-900/50 text-blue-400 rounded-2xl flex items-center justify-center text-xl mb-6">
              <FiLock />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">End-to-End Encrypted</h3>
            <p className="text-slate-400 font-medium text-sm leading-relaxed">
              Files are encrypted on your device before they ever reach our servers. We cannot read your medical records.
            </p>
          </div>

          <div className="bg-slate-800/50 backdrop-blur-md border border-slate-700 p-8 rounded-3xl hover:bg-slate-800 transition-colors">
            <div className="w-12 h-12 bg-emerald-900/50 text-emerald-400 rounded-2xl flex items-center justify-center text-xl mb-6">
              <FiShield />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">HIPAA Compliant Ready</h3>
            <p className="text-slate-400 font-medium text-sm leading-relaxed">
              Our infrastructure is designed to meet strict healthcare compliance standards, ensuring data integrity and audit trails.
            </p>
          </div>

          <div className="bg-slate-800/50 backdrop-blur-md border border-slate-700 p-8 rounded-3xl hover:bg-slate-800 transition-colors">
            <div className="w-12 h-12 bg-purple-900/50 text-purple-400 rounded-2xl flex items-center justify-center text-xl mb-6">
              <FiKey />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Granular Access Control</h3>
            <p className="text-slate-400 font-medium text-sm leading-relaxed">
              Every shared link has a built-in self-destruct timer. You can manually revoke access to any document at any time.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default SecurityPrivacy;
