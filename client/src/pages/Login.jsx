import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiShield, FiSearch, FiLayers, FiShare2, FiMessageCircle, FiKey } from 'react-icons/fi';
import LoginIllustration from '../components/login/LoginIllustration';
import PrivacyCard from '../components/login/PrivacyCard';
import FeatureBadge from '../components/login/FeatureBadge';
import { requestOTP, verifyOTP } from '../services/auth';

const Login = () => {
  const navigate = useNavigate();
  const [telegramId, setTelegramId] = useState('');
  const [otp, setOtp] = useState('');
  const [step, setStep] = useState(1); // 1: Enter Telegram ID, 2: Enter OTP
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleRequestOTP = async (e) => {
    e.preventDefault();
    setError('');
    if (!telegramId.trim()) {
      setError('Please enter your Telegram User ID');
      return;
    }

    try {
      setLoading(true);
      await requestOTP(telegramId);
      setStep(2);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to request OTP');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOTP = async (e) => {
    e.preventDefault();
    setError('');
    if (!otp.trim()) {
      setError('Please enter the OTP');
      return;
    }

    try {
      setLoading(true);
      await verifyOTP(telegramId, otp);
      navigate('/dashboard'); // Redirect to dashboard
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid OTP');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col lg:flex-row font-sans selection:bg-blue-200">
      
      {/* Left Side: Illustration */}
      <div className="hidden lg:block lg:w-[60%] relative">
        <LoginIllustration />
      </div>

      {/* Right Side: Login Form */}
      <div className="w-full lg:w-[40%] flex flex-col justify-between p-8 sm:p-12 xl:p-16 bg-white shadow-[-20px_0_40px_-15px_rgba(0,0,0,0.05)] z-20 min-h-screen">
        
        <div>
          <Link to="/" className="inline-flex items-center gap-2 mb-16 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-teal-500 flex items-center justify-center text-white text-xl font-bold shadow-lg shadow-blue-500/20 group-hover:scale-105 transition-transform">
              M
            </div>
            <span className="font-bold text-xl text-slate-800 tracking-tight">MediVault</span>
          </Link>

          <div className="mb-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-3 tracking-tight">
              Welcome Back 👋
            </h1>
            <p className="text-slate-500 text-lg">
              Access your secure medical vault from anywhere.
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5 mb-10 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-150 fill-mode-both">
            <FeatureBadge title="Secure" icon={FiShield} colorClass="bg-blue-100 text-blue-600" />
            <FeatureBadge title="Fast Search" icon={FiSearch} colorClass="bg-teal-100 text-teal-600" />
            <FeatureBadge title="Smart Organization" icon={FiLayers} colorClass="bg-purple-100 text-purple-600" />
            <FeatureBadge title="Instant Sharing" icon={FiShare2} colorClass="bg-green-100 text-green-600" />
          </div>

          {/* Authentication Section */}
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300 fill-mode-both">
            {error && (
              <div className="mb-4 p-3 bg-red-50 text-red-600 text-sm rounded-lg border border-red-100">
                {error}
              </div>
            )}

            {step === 1 ? (
              <form onSubmit={handleRequestOTP} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Telegram User ID</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <FiMessageCircle className="text-slate-400" />
                    </div>
                    <input
                      type="text"
                      value={telegramId}
                      onChange={(e) => setTelegramId(e.target.value)}
                      className="pl-10 w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                      placeholder="e.g. 123456789"
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 rounded-xl transition-colors disabled:opacity-70"
                >
                  {loading ? 'Sending...' : 'Send OTP'}
                </button>
              </form>
            ) : (
              <form onSubmit={handleVerifyOTP} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Enter OTP</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <FiKey className="text-slate-400" />
                    </div>
                    <input
                      type="text"
                      value={otp}
                      onChange={(e) => setOtp(e.target.value)}
                      className="pl-10 w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all tracking-widest text-center text-lg"
                      placeholder="••••••"
                      maxLength={6}
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 rounded-xl transition-colors disabled:opacity-70"
                >
                  {loading ? 'Verifying...' : 'Login'}
                </button>
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="w-full text-sm text-slate-500 hover:text-slate-700 mt-2"
                >
                  Back
                </button>
              </form>
            )}

            <p className="text-center text-xs text-slate-400 mt-6 font-medium flex items-center justify-center gap-1.5">
              <FiShield className="text-green-500" />
              Secure authentication powered by Telegram OTP.
            </p>
          </div>

          <div className="mt-8 flex justify-center lg:justify-start">
             <PrivacyCard />
          </div>
        </div>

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
