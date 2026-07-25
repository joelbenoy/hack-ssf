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

        <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold text-slate-900 tracking-tight leading-[1.1] mb-6 max-w-5xl mx-auto animate-in fade-in slide-in-from-bottom-6 duration-700 delay-100">
          Your Medical Records, <br className="hidden md:block"/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Securely Shared.</span>
        </h1>

        <p className="text-lg md:text-xl text-slate-500 font-medium max-w-2xl mx-auto mb-10 animate-in fade-in slide-in-from-bottom-6 duration-700 delay-200">
          Store, organize, and securely share your healthcare records anytime, anywhere.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-300">
          <button 
            onClick={() => navigate('/login')}
            className="w-full sm:w-auto px-8 py-4 bg-slate-900 text-white font-bold rounded-md shadow-xl shadow-slate-900/20 hover:bg-blue-600 hover:shadow-blue-500/25 hover:-translate-y-1 transition-all flex items-center justify-center gap-2 text-lg"
          >
            Create Your Vault <FiArrowRight />
          </button>
          <button 
            onClick={() => navigate('/login')}
            className="w-full sm:w-auto px-8 py-4 bg-white text-slate-700 font-bold rounded-md border border-slate-200 hover:bg-slate-50 transition-colors text-lg"
          >
            See How it Works
          </button>
        </div>
      </div>

    </section>
  );
};

export default HeroSection;
