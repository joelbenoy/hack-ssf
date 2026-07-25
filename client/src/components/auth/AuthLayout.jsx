import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Lock, CheckCircle } from 'lucide-react';
import AuthIllustration from './AuthIllustration';
import { motion } from 'framer-motion';

const AuthLayout = ({ children, title, subtitle }) => {
  return (
    <div className="min-h-screen bg-[#F0F4F8] flex items-center justify-center p-4 sm:p-8 font-sans selection:bg-blue-200">
      
      <div className="w-full max-w-[1200px] min-h-[700px] bg-white rounded-[2rem] shadow-2xl flex flex-col lg:flex-row overflow-hidden relative z-10">
        
        {/* Left Side: Illustration (55% width on desktop) */}
        <div className="hidden lg:flex lg:w-[50%] xl:w-[55%] relative overflow-hidden bg-blue-600 rounded-l-[2rem] p-12">
          <AuthIllustration />
        </div>

        {/* Right Side: Auth Forms (100% on mobile, 45% on desktop) */}
        <div className="w-full lg:w-[50%] xl:w-[45%] flex flex-col p-8 sm:p-12 xl:p-16 relative z-20">
          
          <div className="max-w-md w-full mx-auto flex flex-col flex-1 justify-center">
            
            {/* Top Header / Logo */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="mb-10">
                <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-3 tracking-tight">
                  {title}
                </h1>
                <p className="text-slate-500 text-sm sm:text-base font-medium leading-relaxed">
                  {subtitle}
                </p>
              </div>
            </motion.div>

            {/* Dynamic Form Content */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="w-full"
            >
              {children}
            </motion.div>
            
          </div>

        </div>
        
      </div>
      
    </div>
  );
};

export default AuthLayout;
