import React from 'react';
import { FiUploadCloud } from 'react-icons/fi';
import { BsQrCode } from 'react-icons/bs';

const HeroSection = () => {
  return (
    <div className="bg-gradient-healthcare rounded-2xl p-6 md:p-8 text-white shadow-lg relative overflow-hidden mb-6">
      {/* Decorative background shapes */}
      <div className="absolute top-0 right-0 -mt-10 -mr-10 w-40 h-40 bg-white opacity-10 rounded-full blur-2xl"></div>
      <div className="absolute bottom-0 right-20 -mb-10 w-32 h-32 bg-teal-300 opacity-20 rounded-full blur-xl"></div>
      
      <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-3xl font-bold mb-2">Welcome back 👋</h2>
          <p className="text-blue-100 text-lg max-w-md">
            Your Medical Vault is secure and organized.
          </p>
          
          <div className="mt-6 flex flex-wrap gap-4 text-sm">
            <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-lg border border-white/20">
              <span className="text-blue-100 block text-xs uppercase tracking-wider mb-1">Last Upload</span>
              <span className="font-semibold">Today, 10:42 AM</span>
            </div>
            <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-lg border border-white/20">
              <span className="text-blue-100 block text-xs uppercase tracking-wider mb-1">Total Records</span>
              <span className="font-semibold">142 Documents</span>
            </div>
          </div>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-3">
          <button className="flex items-center justify-center gap-2 bg-white text-primary px-5 py-2.5 rounded-xl font-medium hover:bg-blue-50 transition-colors shadow-sm">
            <FiUploadCloud className="text-lg" />
            Quick Upload
          </button>
          <button className="flex items-center justify-center gap-2 bg-teal-500/30 backdrop-blur-sm border border-teal-400/50 text-white px-5 py-2.5 rounded-xl font-medium hover:bg-teal-500/50 transition-colors">
            <BsQrCode className="text-lg" />
            Generate QR
          </button>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
