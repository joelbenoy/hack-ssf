import React from 'react';
import { FiXCircle, FiCheckCircle } from 'react-icons/fi';

const ProblemSolution = () => {
  return (
    <section className="py-24 bg-white relative overflow-hidden" id="problem-solution">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-6">
            Healthcare is broken. <br/> <span className="text-slate-400">Let's fix your part of it.</span>
          </h2>
          <p className="text-lg text-slate-500 font-medium">
            Relying on physical files or scattered WhatsApp photos means you never have the right document when you actually need it.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          
          {/* Problem */}
          <div className="bg-red-50/50 border border-red-100 rounded-3xl p-8 md:p-12">
            <div className="w-14 h-14 bg-red-100 text-red-500 rounded-2xl flex items-center justify-center text-2xl mb-6">
              <FiXCircle />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-4">The Old Way</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <span className="text-red-500 mt-1">✗</span>
                <span className="text-slate-600 font-medium">Fumbling through plastic files at the clinic.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-red-500 mt-1">✗</span>
                <span className="text-slate-600 font-medium">Losing previous prescriptions and lab reports.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-red-500 mt-1">✗</span>
                <span className="text-slate-600 font-medium">Handing your unlocked phone to a receptionist.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-red-500 mt-1">✗</span>
                <span className="text-slate-600 font-medium">Scattered PDFs across email and WhatsApp.</span>
              </li>
            </ul>
          </div>

          {/* Solution */}
          <div className="bg-blue-50/50 border border-blue-100 rounded-3xl p-8 md:p-12 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl -mr-20 -mt-20"></div>
            
            <div className="w-14 h-14 bg-blue-600 text-white rounded-2xl flex items-center justify-center text-2xl mb-6 shadow-lg shadow-blue-500/30 relative z-10">
              <FiCheckCircle />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-4 relative z-10">The MediVault Way</h3>
            <ul className="space-y-4 relative z-10">
              <li className="flex items-start gap-3">
                <span className="text-blue-600 font-bold mt-1">✓</span>
                <span className="text-slate-700 font-bold">Instantly search records by doctor or date.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-blue-600 font-bold mt-1">✓</span>
                <span className="text-slate-700 font-bold">Snap a photo to Telegram; it's auto-organized.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-blue-600 font-bold mt-1">✓</span>
                <span className="text-slate-700 font-bold">Share securely via expiring QR codes.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-blue-600 font-bold mt-1">✓</span>
                <span className="text-slate-700 font-bold">Total ownership of your medical data.</span>
              </li>
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ProblemSolution;
