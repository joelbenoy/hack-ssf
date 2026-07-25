import React from 'react';

const expiries = [
  '30 Minutes', '1 Hour', '24 Hours', '7 Days', '30 Days', 'Never Expires'
];

const ExpirySelector = ({ selectedExpiry, setExpiry }) => {
  return (
    <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm mt-6">
      <h3 className="text-lg font-bold text-slate-800 mb-4">Expiry Settings</h3>
      
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        {expiries.map(exp => {
          const isSelected = selectedExpiry === exp;
          return (
            <button
              key={exp}
              onClick={() => setExpiry(exp)}
              className={`px-3 py-2.5 rounded-xl text-xs font-bold transition-all duration-300 ${
                isSelected 
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20' 
                  : 'bg-slate-50 text-slate-600 border border-slate-200 hover:border-blue-300 hover:bg-white'
              }`}
            >
              {exp}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default ExpirySelector;
