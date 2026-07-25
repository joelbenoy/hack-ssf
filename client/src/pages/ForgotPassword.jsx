import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import AuthLayout from '../components/auth/AuthLayout';
import { FiMail, FiCheckCircle } from 'react-icons/fi';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [isSent, setIsSent] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return;

    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      setIsSent(true);
    }, 1000);
  };

  return (
    <AuthLayout 
      title={isSent ? "Check your email" : "Reset Password"} 
      subtitle={isSent 
        ? "We've sent a password reset link to your email address."
        : "Enter your email address and we'll send you a link to reset your password."}
    >
      {isSent ? (
        <div className="flex flex-col items-center justify-center text-center py-6 animate-in fade-in zoom-in duration-500">
          <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mb-6">
            <FiCheckCircle className="text-4xl text-emerald-500" />
          </div>
          <h3 className="text-xl font-bold text-slate-800 mb-2">Reset link sent!</h3>
          <p className="text-slate-500 mb-8 max-w-sm">
            Please check your inbox at <span className="font-bold text-slate-700">{email}</span> and follow the instructions.
          </p>
          <Link 
            to="/login"
            className="w-full py-3.5 px-4 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl shadow-lg shadow-slate-900/20 hover:-translate-y-0.5 transition-all text-center"
          >
            Back to Login
          </Link>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">Email Address</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                <FiMail className="text-slate-400" />
              </div>
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all text-slate-700 font-medium"
                placeholder="patient@careqr.com"
              />
            </div>
          </div>

          <button 
            type="submit" 
            disabled={isLoading || !email}
            className="w-full py-3.5 px-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-lg shadow-blue-600/20 hover:-translate-y-0.5 transition-all disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:translate-y-0 flex justify-center items-center"
          >
            {isLoading ? (
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            ) : (
              "Send Reset Link"
            )}
          </button>

          <p className="text-center text-sm text-slate-600 font-medium mt-6">
            Remember your password?{' '}
            <Link to="/login" className="font-bold text-blue-600 hover:text-blue-700">
              Back to Login
            </Link>
          </p>
        </form>
      )}
    </AuthLayout>
  );
};

export default ForgotPassword;
