import React from 'react';
import { FiFileText, FiActivity, FiArchive, FiShare2 } from 'react-icons/fi';

const LoginIllustration = () => {
  return (
    <div className="relative w-full h-full bg-slate-50 flex items-center justify-center overflow-hidden p-8 lg:p-16">
      {/* Background Gradients */}
      <div className="absolute top-0 right-0 w-[40rem] h-[40rem] bg-gradient-to-br from-blue-400/20 to-teal-400/20 rounded-full blur-3xl filter mix-blend-multiply opacity-70 animate-blob"></div>
      <div className="absolute bottom-0 left-0 w-[40rem] h-[40rem] bg-gradient-to-tr from-sky-400/20 to-blue-600/20 rounded-full blur-3xl filter mix-blend-multiply opacity-70 animate-blob animation-delay-4000"></div>

      {/* Main Illustration Container */}
      <div className="relative z-10 w-full max-w-lg aspect-square">
        {/* Central Dashboard Mock */}
        <div className="absolute inset-8 bg-white/80 backdrop-blur-xl rounded-3xl border border-white shadow-2xl overflow-hidden flex flex-col">
          {/* Mock Header */}
          <div className="h-14 border-b border-slate-100 flex items-center justify-between px-6 bg-white/50">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-red-400"></div>
              <div className="w-3 h-3 rounded-full bg-amber-400"></div>
              <div className="w-3 h-3 rounded-full bg-green-400"></div>
            </div>
            <div className="w-24 h-4 bg-slate-100 rounded-full"></div>
          </div>
          
          {/* Mock Content area */}
          <div className="p-6 flex-1 flex flex-col gap-4">
            <div className="w-1/3 h-6 bg-slate-200 rounded-md"></div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-blue-50/50 rounded-xl p-4 border border-blue-100/50 h-24"></div>
              <div className="bg-teal-50/50 rounded-xl p-4 border border-teal-100/50 h-24"></div>
            </div>
            <div className="flex-1 bg-slate-50/50 rounded-xl border border-slate-100 mt-2"></div>
          </div>
        </div>

        {/* Floating Cards */}
        {/* Prescription Card */}
        <div className="absolute top-4 -left-8 bg-white p-4 rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-100 animate-float flex items-center gap-3 backdrop-blur-md">
          <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 shrink-0">
            <FiFileText />
          </div>
          <div>
            <div className="text-xs font-bold text-slate-800">Prescription</div>
            <div className="text-[10px] text-slate-500">Dr. Smith • Today</div>
          </div>
        </div>

        {/* Lab Report Card */}
        <div className="absolute bottom-20 -right-4 bg-white p-4 rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-100 animate-float animation-delay-2000 flex items-center gap-3 backdrop-blur-md">
          <div className="w-10 h-10 rounded-full bg-teal-100 flex items-center justify-center text-teal-600 shrink-0">
            <FiActivity />
          </div>
          <div>
            <div className="text-xs font-bold text-slate-800">Blood Test</div>
            <div className="text-[10px] text-slate-500">Normal • Auto-sorted</div>
          </div>
        </div>

        {/* Hospital Bill Card */}
        <div className="absolute -top-4 right-12 bg-white p-3 rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-100 animate-bounce-slow flex items-center gap-3 backdrop-blur-md">
          <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center text-purple-600 shrink-0">
            <FiArchive />
          </div>
          <div>
            <div className="text-xs font-bold text-slate-800">Hospital Bill</div>
          </div>
        </div>

        {/* Share Icon Card */}
        <div className="absolute -bottom-8 left-16 bg-white p-3 rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-100 animate-bounce-slow animation-delay-4000 flex items-center gap-3 backdrop-blur-md">
          <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center text-green-600 shrink-0">
            <FiShare2 />
          </div>
          <div>
            <div className="text-[10px] font-bold text-green-600">Secure Share Link Active</div>
          </div>
        </div>
        
      </div>
    </div>
  );
};

export default LoginIllustration;
