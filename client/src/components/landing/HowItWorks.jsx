import React from 'react';
import { FiUploadCloud, FiCpu, FiSearch, FiShare2, FiSmartphone } from 'react-icons/fi';

const steps = [
  { id: 1, title: 'Upload Record', icon: FiUploadCloud, color: 'text-blue-500 bg-blue-50 border-blue-200' },
  { id: 2, title: 'Auto Organization', icon: FiCpu, color: 'text-teal-500 bg-teal-50 border-teal-200' },
  { id: 3, title: 'Search Anytime', icon: FiSearch, color: 'text-indigo-500 bg-indigo-50 border-indigo-200' },
  { id: 4, title: 'Share Securely', icon: FiShare2, color: 'text-pink-500 bg-pink-50 border-pink-200' },
  { id: 5, title: 'Access Anywhere', icon: FiSmartphone, color: 'text-emerald-500 bg-emerald-50 border-emerald-200' },
];

const HowItWorks = () => {
  return (
    <div id="how-it-works" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight sm:text-4xl">
            How MediVault Works
          </h2>
          <p className="mt-4 text-lg text-slate-500">
            A seamless experience from upload to sharing.
          </p>
        </div>

        <div className="relative">
          {/* Connecting Line */}
          <div className="hidden lg:block absolute top-1/2 left-0 w-full h-0.5 bg-gradient-to-r from-blue-100 via-teal-100 to-emerald-100 -translate-y-1/2 -z-10"></div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8 lg:gap-4 relative z-10">
            {steps.map((step, index) => (
              <div key={step.id} className="flex flex-col items-center relative group">
                {/* Arrow for mobile/tablet */}
                {index !== steps.length - 1 && (
                  <div className="lg:hidden h-8 w-0.5 bg-slate-200 my-2"></div>
                )}
                
                <div className={`w-20 h-20 rounded-full border-4 flex items-center justify-center bg-white shadow-xl group-hover:scale-110 transition-transform duration-300 ${step.color.split(' ')[0]} ${step.color.split(' ')[2]}`}>
                  <step.icon className="text-2xl" />
                </div>
                
                <div className="mt-6 text-center">
                  <div className="text-sm font-bold text-slate-400 mb-1">Step {step.id}</div>
                  <h3 className="text-lg font-bold text-slate-900">{step.title}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HowItWorks;
