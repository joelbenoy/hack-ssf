import React from 'react';
import { FiMessageCircle, FiLayers, FiSearch, FiMaximize, FiLock, FiClock } from 'react-icons/fi';

const features = [
  {
    name: 'Telegram Upload',
    description: 'Upload prescriptions and reports directly from Telegram. Seamless integration with the tools you already use.',
    icon: FiMessageCircle,
    color: 'from-blue-500 to-cyan-400',
    iconBg: 'bg-blue-50 text-blue-600',
  },
  {
    name: 'Smart Organization',
    description: 'Automatically organize records into categories like Prescriptions, Lab Reports, and Bills.',
    icon: FiLayers,
    color: 'from-teal-500 to-emerald-400',
    iconBg: 'bg-teal-50 text-teal-600',
  },
  {
    name: 'Quick Search',
    description: 'Instantly find reports using keywords. Stop digging through piles of physical papers.',
    icon: FiSearch,
    color: 'from-indigo-500 to-purple-400',
    iconBg: 'bg-indigo-50 text-indigo-600',
  },
  {
    name: 'QR Sharing',
    description: 'Generate secure QR codes and temporary links to share records instantly with your doctor.',
    icon: FiMaximize,
    color: 'from-pink-500 to-rose-400',
    iconBg: 'bg-pink-50 text-pink-600',
  },
  {
    name: 'Private & Secure',
    description: 'Only the patient controls access. Enterprise-grade encryption keeps your health data private.',
    icon: FiLock,
    color: 'from-slate-700 to-slate-900',
    iconBg: 'bg-slate-100 text-slate-800',
  },
  {
    name: 'Health Timeline',
    description: 'View your complete medical history chronologically in a beautiful, easy-to-read timeline.',
    icon: FiClock,
    color: 'from-orange-500 to-amber-400',
    iconBg: 'bg-orange-50 text-orange-600',
  },
];

const FeaturesSection = () => {
  return (
    <div id="features" className="py-24 bg-slate-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-base text-blue-600 font-semibold tracking-wide uppercase mb-2">Features</h2>
          <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Everything you need for your health data
          </p>
          <p className="mt-4 max-w-2xl text-xl text-slate-500 mx-auto">
            A comprehensive suite of tools designed to put you back in control of your medical history.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature) => (
            <div key={feature.name} className="relative group bg-white rounded-3xl p-8 shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              {/* Gradient border effect on hover */}
              <div className={`absolute inset-0 bg-gradient-to-r ${feature.color} opacity-0 group-hover:opacity-100 transition-opacity rounded-3xl -z-10 blur-xl`}></div>
              
              <div className={`w-14 h-14 rounded-2xl ${feature.iconBg} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className="text-2xl" />
              </div>
              
              <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.name}</h3>
              <p className="text-slate-500 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FeaturesSection;
