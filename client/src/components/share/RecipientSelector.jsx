import React from 'react';
import { FiUser, FiHome, FiActivity, FiShield, FiUsers, FiMoreHorizontal } from 'react-icons/fi';

const recipients = [
  { id: 'doctor', name: 'Doctor', icon: FiUser },
  { id: 'hospital', name: 'Hospital', icon: FiHome },
  { id: 'laboratory', name: 'Laboratory', icon: FiActivity },
  { id: 'insurance', name: 'Insurance Provider', icon: FiShield },
  { id: 'family', name: 'Family Member', icon: FiUsers },
  { id: 'other', name: 'Other', icon: FiMoreHorizontal },
];

const RecipientSelector = ({ selectedRecipient, setRecipient }) => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
      {recipients.map((rec) => {
        const isSelected = selectedRecipient === rec.id;
        const Icon = rec.icon;
        
        return (
          <button
            key={rec.id}
            onClick={() => setRecipient(rec.id)}
            className={`flex flex-col items-center justify-center p-4 rounded-2xl border transition-all duration-300 group ${
              isSelected 
                ? 'bg-blue-600 border-blue-600 text-white shadow-lg shadow-blue-500/20' 
                : 'bg-white border-slate-200 hover:border-blue-300 hover:bg-slate-50 text-slate-600'
            }`}
          >
            <Icon className={`text-2xl mb-2 transition-transform duration-300 group-hover:scale-110 ${isSelected ? 'text-white' : 'text-slate-400 group-hover:text-blue-500'}`} />
            <span className="text-xs font-bold text-center">
              {rec.name}
            </span>
          </button>
        );
      })}
    </div>
  );
};

export default RecipientSelector;
