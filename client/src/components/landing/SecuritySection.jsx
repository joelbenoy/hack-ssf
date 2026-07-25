import React from 'react';
import { FiShield, FiKey, FiClock, FiLock, FiCheckSquare } from 'react-icons/fi';

const securityFeatures = [
  { name: 'End-to-End Protection', icon: FiShield },
  { name: 'Patient Controlled Access', icon: FiKey },
  { name: 'Temporary Share Links', icon: FiClock },
  { name: 'Google Authentication', icon: FiLock },
  { name: 'QR Verification', icon: FiCheckSquare },
];

const SecuritySection = () => {
  return (
    <div id="security" className="py-24 bg-slate-900 text-white relative overflow-hidden">
      {/* Dark background subtle glow */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl mix-blend-screen opacity-50"></div>
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-teal-600/20 rounded-full blur-3xl mix-blend-screen opacity-50"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-base text-teal-400 font-semibold tracking-wide uppercase mb-2">Security</h2>
          <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-white sm:text-4xl">
            Bank-grade security for your health
          </p>
          <p className="mt-4 max-w-2xl text-xl text-slate-400 mx-auto">
            Your medical records are highly sensitive. We use state-of-the-art encryption to ensure they stay private.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 justify-center">
          {securityFeatures.map((feature, index) => (
            <div key={index} className="bg-slate-800/50 backdrop-blur-md border border-slate-700 p-6 rounded-2xl flex items-center gap-4 hover:bg-slate-800 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-slate-700 flex items-center justify-center text-teal-400">
                <feature.icon className="text-xl" />
              </div>
              <h3 className="text-lg font-medium text-slate-200">{feature.name}</h3>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SecuritySection;
