import React from 'react';

const Step = ({ number, title, description }) => (
  <div className="relative flex flex-col md:items-center text-left md:text-center group">
    <div className="hidden md:block absolute top-10 left-1/2 w-full h-[2px] bg-slate-100 -z-10 group-last:hidden">
      <div className="h-full bg-blue-500 w-0 group-hover:w-full transition-all duration-700 ease-out"></div>
    </div>
    
    <div className="w-20 h-20 rounded-3xl bg-white border-2 border-slate-100 flex items-center justify-center text-3xl font-black text-slate-300 mb-6 shadow-sm group-hover:border-blue-500 group-hover:text-blue-600 group-hover:-translate-y-2 transition-all duration-300">
      {number}
    </div>
    
    <h3 className="text-xl font-bold text-slate-900 mb-3">{title}</h3>
    <p className="text-sm font-medium text-slate-500 max-w-xs">{description}</p>
  </div>
);

const HowItWorks = () => {
  return (
    <section className="py-24 bg-slate-50" id="how-it-works">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-6">
            From chaos to clarity in 3 steps.
          </h2>
          <p className="text-lg text-slate-500 font-medium">
            Getting started with MediVault is effortless. You don't need to be tech-savvy to take control of your health.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-12 md:gap-6 relative z-10">
          <Step 
            number="1"
            title="Create your Vault"
            description="Sign in instantly using your Google Account. No complex forms or passwords to remember."
          />
          <Step 
            number="2"
            title="Upload Records"
            description="Take a photo of your prescription, upload a PDF, or forward it to our Telegram Bot."
          />
          <Step 
            number="3"
            title="Share Securely"
            description="Generate an expiring QR code when visiting the doctor. Revoke access at any time."
          />
        </div>

      </div>
    </section>
  );
};

export default HowItWorks;
