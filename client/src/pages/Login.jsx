import React from 'react';
import { Link } from 'react-router-dom';
import { FiShield, FiSearch, FiLayers, FiShare2 } from 'react-icons/fi';
import LoginIllustration from '../components/login/LoginIllustration';
import GoogleLoginButton from '../components/login/GoogleLoginButton';
import PrivacyCard from '../components/login/PrivacyCard';
import FeatureBadge from '../components/login/FeatureBadge';

const Login = () => {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col lg:flex-row font-sans selection:bg-blue-200">
      
      {/* Left Side: Illustration (Hidden on mobile/tablet, 60% width on desktop) */}
      <div className="hidden lg:block lg:w-[60%] relative">
        <LoginIllustration />
      </div>

      {/* Right Side: Login Form (100% on mobile, 40% on desktop) */}
      <div className="w-full lg:w-[40%] flex flex-col justify-between p-8 sm:p-12 xl:p-16 bg-white shadow-[-20px_0_40px_-15px_rgba(0,0,0,0.05)] z-20 min-h-screen">
        
        {/* Top Header / Logo */}
        <div>
          <Link to="/" className="inline-flex items-center gap-2 mb-16 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-teal-500 flex items-center justify-center text-white text-xl font-bold shadow-lg shadow-blue-500/20 group-hover:scale-105 transition-transform">
              M
            </div>
            <span className="font-bold text-xl text-slate-800 tracking-tight">MediVault</span>
          </Link>

          {/* Welcome Text */}
          <div className="mb-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-3 tracking-tight">
              Welcome Back 👋
            </h1>
            <p className="text-slate-500 text-lg">
              Access your secure medical vault from anywhere.
            </p>
          </div>

          {/* Quick Benefits Badges */}
          <div className="flex flex-wrap gap-2.5 mb-10 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-150 fill-mode-both">
            <FeatureBadge title="Secure" icon={FiShield} colorClass="bg-blue-100 text-blue-600" />
            <FeatureBadge title="Fast Search" icon={FiSearch} colorClass="bg-teal-100 text-teal-600" />
            <FeatureBadge title="Smart Organization" icon={FiLayers} colorClass="bg-purple-100 text-purple-600" />
            <FeatureBadge title="Instant Sharing" icon={FiShare2} colorClass="bg-green-100 text-green-600" />
          </div>

          {/* Authentication Section */}
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300 fill-mode-both">
            <GoogleLoginButton />
            <p className="text-center text-xs text-slate-400 mt-4 font-medium flex items-center justify-center gap-1.5">
              <FiShield className="text-green-500" />
              No passwords. Secure authentication powered by Google.
            </p>
          </div>

          {/* Privacy Card */}
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 delay-500 fill-mode-both flex justify-center lg:justify-start">
             <PrivacyCard />
          </div>
        </div>

        {/* Footer Links */}
        <div className="mt-12 pt-8 border-t border-slate-100 flex flex-wrap gap-x-6 gap-y-2 text-xs font-medium text-slate-400">
          <a href="#" className="hover:text-blue-600 transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-blue-600 transition-colors">Terms</a>
          <a href="#" className="hover:text-blue-600 transition-colors">Help Center</a>
          <a href="#" className="hover:text-blue-600 transition-colors">Contact</a>
        </div>
        
      </div>
    </div>
  );
};

export default Login;
