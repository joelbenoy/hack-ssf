import React, { useState } from 'react';
import { ArrowRight, Loader2, PlayCircle } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

const DemoLoginCard = ({ onFillDemo }) => {
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleDemoClick = async () => {
    setIsLoading(true);
    onFillDemo('demo@careqr.com', '123456');
    
    try {
      await login('demo@careqr.com', '123456');
      setIsLoading(false);
      alert("Welcome to the CareQR Demo!");
      navigate('/dashboard');
    } catch (error) {
      setIsLoading(false);
      console.error(error);
    }
  };

  return (
    <div className="mt-10 pt-8 border-t border-slate-200">
      <div className="flex items-center gap-3 mb-2">
        <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center shrink-0">
          <PlayCircle className="text-blue-600 w-4 h-4" />
        </div>
        <div>
          <h4 className="font-extrabold text-slate-800 text-sm">Quick Demo</h4>
          <p className="text-xs text-slate-500 font-medium">Try the complete CareQR experience instantly.</p>
        </div>
      </div>

      <button 
        type="button"
        onClick={handleDemoClick}
        disabled={isLoading}
        className="w-full mt-4 flex items-center justify-center gap-2 py-3.5 px-6 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl text-sm font-bold shadow-lg shadow-blue-500/20 hover:shadow-blue-500/30 hover:-translate-y-0.5 transition-all disabled:opacity-70 disabled:cursor-not-allowed group"
      >
        {isLoading ? (
          <Loader2 className="w-5 h-5 animate-spin" />
        ) : (
          <>
            Continue with Demo 
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </>
        )}
      </button>

      <div className="mt-4 flex justify-center">
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-100 text-[10px] font-bold text-slate-500 uppercase tracking-wider">
          No Registration Required
        </span>
      </div>
      
    </div>
  );
};

export default DemoLoginCard;
