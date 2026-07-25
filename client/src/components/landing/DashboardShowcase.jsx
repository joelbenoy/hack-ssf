import React from 'react';
import { FiCheckCircle } from 'react-icons/fi';

const DashboardShowcase = () => {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Text Content */}
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold mb-6">
              Beautiful Interface
            </div>
            <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-6">
              A dashboard that feels like magic.
            </h2>
            <p className="text-lg text-slate-500 font-medium mb-8">
              We stripped away the complexity of traditional healthcare portals. What's left is a clean, hyper-fast interface that puts your medical records front and center.
            </p>
            
            <ul className="space-y-5">
              <li className="flex items-start gap-4">
                <div className="mt-1 bg-blue-100 text-blue-600 rounded-full p-1"><FiCheckCircle /></div>
                <div>
                  <h4 className="font-bold text-slate-800">Unified View</h4>
                  <p className="text-sm text-slate-500 font-medium">See all your recent uploads, shares, and vital stats in one place.</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="mt-1 bg-blue-100 text-blue-600 rounded-full p-1"><FiCheckCircle /></div>
                <div>
                  <h4 className="font-bold text-slate-800">Seamless Navigation</h4>
                  <p className="text-sm text-slate-500 font-medium">Jump between Categories, Search, and the Share Center instantly.</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="mt-1 bg-blue-100 text-blue-600 rounded-full p-1"><FiCheckCircle /></div>
                <div>
                  <h4 className="font-bold text-slate-800">Dark Mode Ready</h4>
                  <p className="text-sm text-slate-500 font-medium">Beautifully designed themes that respect your system preferences.</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Visual Showcase (Abstract) */}
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-tr from-blue-600 to-purple-600 rounded-3xl rotate-3 opacity-10 blur-xl"></div>
            
            <div className="bg-slate-50 border border-slate-200 rounded-3xl p-4 shadow-2xl relative z-10 transform -rotate-1 hover:rotate-0 transition-transform duration-500">
              
              {/* Fake Dashboard Topbar */}
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-200">
                <div className="w-32 h-4 bg-slate-200 rounded-full"></div>
                <div className="flex gap-2">
                  <div className="w-8 h-8 rounded-full bg-slate-200"></div>
                  <div className="w-8 h-8 rounded-full bg-blue-200"></div>
                </div>
              </div>

              {/* Fake Grid */}
              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="h-20 bg-white rounded-2xl border border-slate-200 shadow-sm"></div>
                <div className="h-20 bg-white rounded-2xl border border-slate-200 shadow-sm"></div>
                <div className="h-20 bg-white rounded-2xl border border-slate-200 shadow-sm"></div>
              </div>

              {/* Fake List */}
              <div className="space-y-3">
                <div className="h-12 bg-white rounded-xl border border-slate-200 flex items-center px-4 gap-4">
                  <div className="w-8 h-8 bg-blue-100 rounded-lg"></div>
                  <div className="w-48 h-3 bg-slate-200 rounded-full"></div>
                </div>
                <div className="h-12 bg-white rounded-xl border border-slate-200 flex items-center px-4 gap-4">
                  <div className="w-8 h-8 bg-emerald-100 rounded-lg"></div>
                  <div className="w-32 h-3 bg-slate-200 rounded-full"></div>
                </div>
                <div className="h-12 bg-white rounded-xl border border-slate-200 flex items-center px-4 gap-4">
                  <div className="w-8 h-8 bg-purple-100 rounded-lg"></div>
                  <div className="w-40 h-3 bg-slate-200 rounded-full"></div>
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default DashboardShowcase;
