import React from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';

const CallToAction = () => {
  return (
    <div className="py-24 bg-white relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-blue-600 to-teal-500 rounded-[2.5rem] p-10 md:p-16 text-center relative overflow-hidden shadow-2xl shadow-blue-500/20">
          {/* Decorative Background Patterns */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-20 -mt-20"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -ml-20 -mb-20"></div>
          
          <div className="relative z-10">
            <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight mb-6">
              Take Control of Your Medical Records
            </h2>
            <p className="text-blue-100 text-lg md:text-xl max-w-2xl mx-auto mb-10">
              Join thousands of patients who trust MediVault to keep their healthcare data organized, secure, and always accessible.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/login" className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 border border-transparent text-base font-bold rounded-2xl text-blue-600 bg-white hover:bg-slate-50 md:text-lg shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-300">
                Continue with Google
              </Link>
              <Link to="/dashboard" className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 border border-blue-300/30 text-base font-bold rounded-2xl text-white bg-blue-700/30 hover:bg-blue-700/50 backdrop-blur-sm md:text-lg hover:-translate-y-1 transition-all duration-300 group">
                Explore Dashboard
                <FiArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CallToAction;
