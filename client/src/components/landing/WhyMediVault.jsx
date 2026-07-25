import React from 'react';
import { FiCheckCircle } from 'react-icons/fi';

const WhyMediVault = () => {
  const benefits = [
    'Patient-owned records',
    'Secure cloud storage',
    'Fast retrieval',
    'Temporary secure sharing',
    'Cross-hospital access',
    'Privacy-first approach'
  ];

  return (
    <div id="about" className="py-24 bg-slate-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
          
          {/* Illustration Left */}
          <div className="relative mb-12 lg:mb-0">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-teal-400 rounded-3xl transform -rotate-3 scale-105 opacity-20 blur-lg"></div>
            <div className="relative bg-white p-8 rounded-3xl border border-slate-100 shadow-xl aspect-square flex items-center justify-center overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-blue-50 rounded-full blur-3xl -mr-20 -mt-20"></div>
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-teal-50 rounded-full blur-3xl -ml-20 -mb-20"></div>
              
              <div className="relative z-10 w-full max-w-sm">
                <div className="bg-white/80 backdrop-blur shadow-lg rounded-2xl p-6 border border-slate-100 mb-6 transform -rotate-2 hover:rotate-0 transition-transform">
                  <div className="flex justify-between items-center mb-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-full"></div>
                    <div className="px-3 py-1 bg-green-100 text-green-600 text-xs font-bold rounded-full">Secure</div>
                  </div>
                  <div className="h-4 bg-slate-100 rounded w-3/4 mb-2"></div>
                  <div className="h-4 bg-slate-100 rounded w-1/2"></div>
                </div>
                
                <div className="bg-white/80 backdrop-blur shadow-lg rounded-2xl p-6 border border-slate-100 transform rotate-2 hover:rotate-0 transition-transform ml-8">
                  <div className="flex gap-4 items-center mb-4">
                    <div className="w-10 h-10 bg-teal-100 rounded-lg"></div>
                    <div className="flex-1">
                      <div className="h-3 bg-slate-100 rounded w-full mb-2"></div>
                      <div className="h-3 bg-slate-100 rounded w-2/3"></div>
                    </div>
                  </div>
                  <div className="h-10 bg-blue-50 rounded-lg w-full flex items-center justify-center">
                    <div className="h-2 w-12 bg-blue-200 rounded-full"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Content Right */}
          <div>
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight sm:text-4xl mb-6">
              Why choose MediVault?
            </h2>
            <p className="text-lg text-slate-500 mb-8 leading-relaxed">
              We believe that your health data belongs to you. MediVault was built to break down the silos between hospitals and give you complete control over your medical history, without compromising on security or ease of use.
            </p>
            
            <ul className="space-y-4">
              {benefits.map((benefit, index) => (
                <li key={index} className="flex items-center gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                    <FiCheckCircle className="w-4 h-4" />
                  </div>
                  <span className="text-slate-700 font-medium">{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
          
        </div>
      </div>
    </div>
  );
};

export default WhyMediVault;
