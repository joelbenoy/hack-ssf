import React from 'react';
import { motion } from 'framer-motion';
import { BsQrCode } from 'react-icons/bs';
import { FiFacebook, FiLinkedin, FiInstagram } from 'react-icons/fi';
import { Link } from 'react-router-dom';

const AuthIllustration = () => {
  return (
    <div className="w-full h-full flex flex-col justify-between relative text-white">
      
      {/* Top Logo */}
      <Link to="/" className="inline-flex items-center gap-2 group z-10 w-fit">
        <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center text-blue-600 shadow-md">
          <BsQrCode className="text-lg" />
        </div>
        <span className="font-extrabold text-xl tracking-tight">CareQR</span>
      </Link>

      {/* Center Image */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="flex-1 flex items-center justify-center relative w-full max-w-sm mx-auto"
      >
        <img 
          src="/auth-illustration.png" 
          alt="Healthcare Illustration" 
          className="w-full h-auto object-contain rounded-2xl shadow-xl shadow-blue-900/20"
        />
      </motion.div>

      {/* Bottom Footer / Socials */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="flex flex-col items-center gap-4 mt-8 z-10"
      >
        <div className="flex gap-6">
          <a href="#" className="text-white/80 hover:text-white transition-colors">
            <FiFacebook className="w-5 h-5" />
          </a>
          <a href="#" className="text-white/80 hover:text-white transition-colors">
            <FiLinkedin className="w-5 h-5" />
          </a>
          <a href="#" className="text-white/80 hover:text-white transition-colors">
            <FiInstagram className="w-5 h-5" />
          </a>
        </div>
        <div className="text-center text-white/60 text-xs leading-relaxed">
          ©CareQR.HR<br/>
          All rights reserved
        </div>
      </motion.div>

    </div>
  );
};

export default AuthIllustration;
