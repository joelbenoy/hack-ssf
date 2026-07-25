import React from 'react';

const TrustedEcosystem = () => {
  return (
    <section className="py-12 border-b border-slate-100 bg-white">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <p className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-8">
          A Secure Ecosystem Trusted By Patients Worldwide
        </p>
        
        {/* Abstract representation of trusted partners/technologies */}
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
          <div className="text-xl md:text-2xl font-black text-slate-800 flex items-center gap-2">
            <span className="w-8 h-8 rounded-lg bg-blue-600 text-white flex items-center justify-center text-sm">G</span> Google Cloud
          </div>
          <div className="text-xl md:text-2xl font-black text-slate-800 flex items-center gap-2">
            <span className="w-8 h-8 rounded-full bg-blue-400 text-white flex items-center justify-center text-sm">T</span> Telegram API
          </div>
          <div className="text-xl md:text-2xl font-black text-slate-800 flex items-center gap-2">
            <span className="w-8 h-8 rounded bg-slate-900 text-white flex items-center justify-center text-sm">AES</span> 256-Bit
          </div>
          <div className="text-xl md:text-2xl font-black text-slate-800 flex items-center gap-2">
            <span className="w-8 h-8 rounded-lg bg-emerald-500 text-white flex items-center justify-center text-sm">✓</span> HIPAA Ready
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustedEcosystem;
