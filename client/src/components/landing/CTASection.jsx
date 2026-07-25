import React from 'react';
import { FiArrowRight } from 'react-icons/fi';
import { BsQrCode } from 'react-icons/bs';
import { useNavigate } from 'react-router-dom';

const CTASection = () => {
  const navigate = useNavigate();

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="bg-[#0A1128] rounded-[3rem] p-12 md:p-20 relative overflow-hidden shadow-2xl flex flex-col lg:flex-row items-center justify-between gap-12">
          
          {/* Decorative Background Elements */}
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-600 rounded-full blur-[150px] opacity-20 pointer-events-none translate-x-1/3 -translate-y-1/3"></div>
          <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-purple-600 rounded-full blur-[150px] opacity-20 pointer-events-none -translate-x-1/3 translate-y-1/3"></div>
          
          {/* Circular rings */}
          <div className="absolute -right-20 top-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-white/5 rounded-full pointer-events-none"></div>
          <div className="absolute -right-40 top-1/2 -translate-y-1/2 w-[1000px] h-[1000px] border border-white/5 rounded-full pointer-events-none"></div>

          {/* Text Content */}
          <div className="relative z-10 max-w-2xl text-center lg:text-left">
            <h2 className="text-4xl md:text-6xl font-extrabold text-white tracking-tight mb-6 leading-tight">
              Take control of your medical history today.
            </h2>
            <p className="text-lg md:text-xl text-blue-100/80 font-medium mb-10 max-w-xl mx-auto lg:mx-0">
              Join thousands of patients who have replaced their chaotic physical folders with a secure, intelligent digital vault.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <button 
                onClick={() => navigate('/login')}
                className="w-full sm:w-auto px-8 py-4 bg-white text-slate-900 font-bold rounded-md shadow-xl hover:shadow-2xl hover:bg-slate-50 hover:-translate-y-1 transition-all flex items-center justify-center gap-2 text-lg"
              >
                Create Free Account <FiArrowRight />
              </button>
            </div>
            <p className="text-sm text-blue-200/60 mt-6 font-medium">No credit card required. Connect via Google.</p>
          </div>
          
          {/* Custom Transparent Image */}
          <div className="relative z-10 hidden md:block w-full max-w-md">
            <img src="/custom-image.png" alt="Feature Graphic" className="w-full h-auto object-contain" />
          </div>

        </div>

      </div>
    </section>
  );
};

export default CTASection;
