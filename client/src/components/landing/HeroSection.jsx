import React from 'react';
import { Link } from 'react-router-dom';
import { FiPlayCircle, FiShield, FiFileText, FiFolder } from 'react-icons/fi';

const HeroSection = () => {
  return (
    <div className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      {/* Background gradients */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-blue-400/20 rounded-full blur-3xl filter mix-blend-multiply opacity-70 animate-blob"></div>
      <div className="absolute top-0 right-40 w-72 h-72 bg-teal-400/20 rounded-full blur-3xl filter mix-blend-multiply opacity-70 animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-8 left-20 w-72 h-72 bg-sky-400/20 rounded-full blur-3xl filter mix-blend-multiply opacity-70 animate-blob animation-delay-4000"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="lg:grid lg:grid-cols-12 lg:gap-16 items-center">
          
          {/* Text Content */}
          <div className="lg:col-span-6 text-center lg:text-left mb-16 lg:mb-0">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 border border-blue-100 text-blue-600 text-sm font-medium mb-8">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
              </span>
              Hackathon Winning Project 2026
            </div>
            
            <h1 className="text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.1] mb-6">
              Your Medical Records. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-sky-500">Organized. Secure.</span> <br />
              Always With You.
            </h1>
            
            <p className="text-lg text-slate-500 mb-10 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Store prescriptions, lab reports, hospital bills, pharmacy bills, and medical records in one secure vault. Upload through Telegram or the web and share only what you choose.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <Link to="/login" className="w-full sm:w-auto flex items-center justify-center px-8 py-4 border border-transparent text-base font-medium rounded-2xl text-white bg-blue-600 hover:bg-blue-700 md:text-lg shadow-xl shadow-blue-500/30 hover:shadow-2xl hover:shadow-blue-500/40 hover:-translate-y-1 transition-all duration-300">
                Continue with Google
              </Link>
              <a href="#demo" className="w-full sm:w-auto flex items-center justify-center px-8 py-4 border border-slate-200 text-base font-medium rounded-2xl text-slate-700 bg-white hover:bg-slate-50 md:text-lg hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group">
                <FiPlayCircle className="mr-2 text-xl text-slate-400 group-hover:text-blue-600 transition-colors" />
                Watch Demo
              </a>
            </div>
          </div>
          
          {/* Illustration/Mockup Area */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-3xl bg-white border border-slate-100 shadow-2xl shadow-slate-200/50 p-2 overflow-hidden aspect-[4/3] transform lg:rotate-2 lg:hover:rotate-0 transition-transform duration-500">
              <div className="absolute inset-0 bg-gradient-to-br from-slate-50 to-white -z-10"></div>
              
              {/* Mock Dashboard UI Top Bar */}
              <div className="h-12 border-b border-slate-100 flex items-center px-4 gap-2">
                <div className="w-3 h-3 rounded-full bg-red-400"></div>
                <div className="w-3 h-3 rounded-full bg-amber-400"></div>
                <div className="w-3 h-3 rounded-full bg-green-400"></div>
              </div>
              
              <div className="p-6 flex flex-col h-full gap-4 relative">
                {/* Mock UI Content */}
                <div className="w-1/2 h-8 bg-slate-100 rounded-lg"></div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="h-24 bg-blue-50 rounded-xl border border-blue-100 p-4">
                    <div className="w-8 h-8 rounded-full bg-blue-200 mb-2"></div>
                    <div className="w-1/2 h-2 bg-blue-200 rounded-full mb-2"></div>
                    <div className="w-3/4 h-2 bg-blue-200 rounded-full"></div>
                  </div>
                  <div className="h-24 bg-teal-50 rounded-xl border border-teal-100 p-4">
                    <div className="w-8 h-8 rounded-full bg-teal-200 mb-2"></div>
                    <div className="w-1/2 h-2 bg-teal-200 rounded-full mb-2"></div>
                    <div className="w-3/4 h-2 bg-teal-200 rounded-full"></div>
                  </div>
                </div>
                
                <div className="flex-1 bg-slate-50 rounded-xl border border-slate-100 p-4 space-y-3 mt-2">
                  <div className="flex gap-4 items-center">
                    <div className="w-10 h-10 rounded-lg bg-indigo-100 shrink-0"></div>
                    <div className="space-y-2 flex-1">
                      <div className="w-full h-2 bg-slate-200 rounded-full"></div>
                      <div className="w-2/3 h-2 bg-slate-200 rounded-full"></div>
                    </div>
                  </div>
                  <div className="flex gap-4 items-center">
                    <div className="w-10 h-10 rounded-lg bg-emerald-100 shrink-0"></div>
                    <div className="space-y-2 flex-1">
                      <div className="w-full h-2 bg-slate-200 rounded-full"></div>
                      <div className="w-1/2 h-2 bg-slate-200 rounded-full"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Elements */}
            <div className="absolute -left-12 top-20 bg-white p-4 rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-100 animate-bounce-slow flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                <FiShield />
              </div>
              <div>
                <div className="text-xs font-bold text-slate-800">Secure Vault</div>
                <div className="text-xs text-slate-500">Encrypted</div>
              </div>
            </div>
            
            <div className="absolute -right-8 bottom-20 bg-white p-4 rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-100 animate-float flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                <FiFileText />
              </div>
              <div>
                <div className="text-xs font-bold text-slate-800">Lab Report</div>
                <div className="text-xs text-slate-500">Auto-categorized</div>
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
