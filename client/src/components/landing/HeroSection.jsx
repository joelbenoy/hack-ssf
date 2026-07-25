import React from 'react';
import { FiArrowRight, FiShield } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';

const HeroSection = () => {
  const navigate = useNavigate();

  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden bg-slate-50">
      
      {/* Background Gradients */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[1000px] h-[500px] bg-gradient-to-b from-blue-100/50 to-transparent -z-10 rounded-full blur-3xl opacity-70"></div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
        
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-xs md:text-sm font-bold mb-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <FiShield className="text-blue-500" />
          <span>Patient-Owned. End-to-End Encrypted.</span>
        </div>

        <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold text-slate-900 tracking-tight leading-[1.1] mb-6 max-w-5xl mx-auto animate-in fade-in slide-in-from-bottom-6 duration-700 delay-100">
          Your Medical Records, <br className="hidden md:block"/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Finally Organized.</span>
        </h1>

        <p className="text-lg md:text-xl text-slate-500 font-medium max-w-2xl mx-auto mb-10 animate-in fade-in slide-in-from-bottom-6 duration-700 delay-200">
          Stop losing prescriptions and lab reports. Securely store, instantly search, and seamlessly share your entire medical history from one intelligent vault.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-300">
          <button 
            onClick={() => navigate('/login')}
            className="w-full sm:w-auto px-8 py-4 bg-slate-900 text-white font-bold rounded-full shadow-xl shadow-slate-900/20 hover:bg-blue-600 hover:shadow-blue-500/25 hover:-translate-y-1 transition-all flex items-center justify-center gap-2 text-lg"
          >
            Create Your Vault <FiArrowRight />
          </button>
          <button 
            onClick={() => navigate('/login')}
            className="w-full sm:w-auto px-8 py-4 bg-white text-slate-700 font-bold rounded-full border border-slate-200 hover:bg-slate-50 transition-colors text-lg"
          >
            See How it Works
          </button>
        </div>
      </div>

      {/* Dashboard Mockup (Floating Image representation) */}
      <div className="max-w-6xl mx-auto px-6 mt-20 relative animate-in fade-in slide-in-from-bottom-12 duration-1000 delay-500">
        <div className="relative rounded-[2rem] border border-slate-200/50 bg-white/50 p-2 md:p-4 backdrop-blur-sm shadow-2xl">
          <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/10 to-purple-500/10 rounded-[2rem] -z-10 blur-xl"></div>
          
          <div className="bg-white border border-slate-100 rounded-3xl overflow-hidden shadow-sm aspect-video flex flex-col relative">
            
            {/* Fake Browser Chrome */}
            <div className="h-12 bg-slate-50 border-b border-slate-100 flex items-center px-4 gap-2">
              <div className="w-3 h-3 rounded-full bg-red-400"></div>
              <div className="w-3 h-3 rounded-full bg-amber-400"></div>
              <div className="w-3 h-3 rounded-full bg-green-400"></div>
            </div>

            {/* Abstract UI Representation */}
            <div className="flex-1 flex bg-slate-100/50 p-4 gap-4">
              <div className="w-48 bg-white rounded-2xl border border-slate-100 hidden md:block"></div>
              <div className="flex-1 flex flex-col gap-4">
                <div className="h-24 bg-white rounded-2xl border border-slate-100"></div>
                <div className="flex-1 bg-white rounded-2xl border border-slate-100"></div>
              </div>
            </div>

            {/* Overlay Gradient for fade out effect at the bottom */}
            <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-white to-transparent pointer-events-none"></div>
          </div>
        </div>
      </div>

    </section>
  );
};

export default HeroSection;
