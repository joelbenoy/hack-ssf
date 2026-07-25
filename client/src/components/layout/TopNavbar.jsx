import React, { useState, useEffect } from 'react';
import { FiSearch, FiBell, FiMoon, FiMenu, FiLink, FiCheck, FiRefreshCw } from 'react-icons/fi';
import { getApiBaseUrl } from '../../services/api';

const TopNavbar = () => {
  const [patientId, setPatientId] = useState(localStorage.getItem('active_patient_id') || '571634');
  const [colabUrl, setColabUrl] = useState(localStorage.getItem('colab_backend_url') || '');
  const [showConfig, setShowConfig] = useState(false);
  const [savedMessage, setSavedMessage] = useState('');

  const handleSaveConfig = () => {
    if (patientId.trim()) {
      localStorage.setItem('active_patient_id', patientId.trim());
    }
    if (colabUrl.trim()) {
      localStorage.setItem('colab_backend_url', colabUrl.trim());
    } else {
      localStorage.removeItem('colab_backend_url');
    }
    setSavedMessage('Saved! Reloading...');
    setTimeout(() => {
      window.location.reload();
    }, 800);
  };

  return (
    <header className="h-20 bg-white/80 backdrop-blur-md border-b border-gray-100 flex items-center justify-between px-6 sticky top-0 z-20">
      <div className="flex items-center flex-1 gap-4">
        <button className="md:hidden p-2 text-gray-500 hover:bg-gray-100 rounded-lg">
          <FiMenu className="text-2xl" />
        </button>
        
        <div className="hidden md:flex relative w-full max-w-lg">
          <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-lg" />
          <input 
            type="text" 
            placeholder="Search prescriptions, reports, bills..." 
            className="w-full bg-gray-50 border border-gray-200 rounded-full py-2.5 pl-11 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
          />
        </div>
      </div>
      
      <div className="flex items-center gap-4">
        {/* Colab / Patient ID Quick Badge */}
        <button 
          onClick={() => setShowConfig(!showConfig)}
          className="flex items-center gap-2 bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200 px-3 py-1.5 rounded-full text-xs font-semibold transition-all"
        >
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          <span>ID: {patientId}</span>
          <FiLink className="text-blue-500" />
        </button>

        <button className="w-10 h-10 flex items-center justify-center rounded-full text-gray-500 hover:bg-gray-100 transition-colors">
          <FiMoon className="text-xl" />
        </button>
        
        <button className="w-10 h-10 flex items-center justify-center rounded-full text-gray-500 hover:bg-gray-100 transition-colors relative">
          <FiBell className="text-xl" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
        </button>
        
        <div className="h-8 w-px bg-gray-200 mx-1"></div>
        
        <button className="flex items-center gap-3 hover:opacity-80 transition-opacity">
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-500 to-teal-400 p-0.5">
            <div className="w-full h-full rounded-full border-2 border-white overflow-hidden bg-white">
              <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Alex" alt="User" className="w-full h-full object-cover" />
            </div>
          </div>
          <div className="hidden md:block text-left">
            <p className="text-sm font-semibold text-gray-800">Patient #{patientId}</p>
            <p className="text-xs text-gray-500">MediVault Connected</p>
          </div>
        </button>
      </div>

      {/* Config Popover */}
      {showConfig && (
        <div className="absolute top-24 right-6 bg-white border border-gray-200 shadow-2xl rounded-2xl p-6 w-96 z-50 animate-in fade-in slide-in-from-top-4 duration-200">
          <h3 className="font-bold text-gray-900 text-base mb-1">🔗 Backend & Patient Setup</h3>
          <p className="text-xs text-gray-500 mb-4">Connect your Google Colab ngrok API and set your Telegram Patient ID.</p>
          
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">Telegram Patient ID (6-Digits)</label>
              <input 
                type="text" 
                value={patientId}
                onChange={(e) => setPatientId(e.target.value)}
                placeholder="e.g. 571634"
                className="w-full border border-gray-300 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">Google Colab ngrok URL (Optional)</label>
              <input 
                type="text" 
                value={colabUrl}
                onChange={(e) => setColabUrl(e.target.value)}
                placeholder="https://xxxx.ngrok-free.app"
                className="w-full border border-gray-300 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
              />
              <p className="text-[10px] text-gray-400 mt-1">Leave empty to use local Node server at http://localhost:5000</p>
            </div>

            {savedMessage && (
              <div className="text-xs text-emerald-600 font-semibold flex items-center gap-1">
                <FiCheck /> {savedMessage}
              </div>
            )}

            <div className="flex items-center justify-end gap-2 pt-2">
              <button 
                onClick={() => setShowConfig(false)}
                className="px-3 py-1.5 text-xs text-gray-500 hover:bg-gray-100 rounded-lg"
              >
                Cancel
              </button>
              <button 
                onClick={handleSaveConfig}
                className="px-4 py-1.5 text-xs bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg shadow-md shadow-blue-500/20 flex items-center gap-1"
              >
                <FiRefreshCw /> Save & Sync
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default TopNavbar;
