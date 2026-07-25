import React from 'react';
import { FiFileText, FiActivity, FiImage, FiArchive, FiShield } from 'react-icons/fi';

const mockRecords = [
  { id: 1, title: 'Prescription', type: 'Prescription', date: '20 Jul 2026', icon: FiFileText, color: 'text-blue-500' },
  { id: 2, title: 'Blood Test', type: 'Lab Report', date: '18 Jul 2026', icon: FiActivity, color: 'text-teal-500' },
  { id: 3, title: 'MRI Scan', type: 'Radiology', date: '15 Jul 2026', icon: FiImage, color: 'text-purple-500' },
  { id: 4, title: 'Hospital Bill', type: 'Billing', date: '10 Jul 2026', icon: FiArchive, color: 'text-indigo-500' },
  { id: 5, title: 'Insurance', type: 'Insurance', date: '01 Jul 2026', icon: FiShield, color: 'text-emerald-500' },
];

const RecordSelector = ({ selectedRecords, toggleRecord }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      {mockRecords.map((record) => {
        const isSelected = selectedRecords.includes(record.id);
        const Icon = record.icon;
        
        return (
          <div 
            key={record.id}
            onClick={() => toggleRecord(record.id)}
            className={`flex items-center gap-3 p-3 rounded-2xl border cursor-pointer transition-all duration-300 ${
              isSelected 
                ? 'bg-blue-50 border-blue-500 shadow-md shadow-blue-500/10' 
                : 'bg-white border-slate-200 hover:border-blue-300 hover:shadow-sm'
            }`}
          >
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${isSelected ? 'bg-blue-500 text-white' : 'bg-slate-50 ' + record.color} transition-colors`}>
              <Icon className="text-lg" />
            </div>
            <div className="flex-1 min-w-0">
              <h4 className={`text-sm font-bold truncate ${isSelected ? 'text-blue-900' : 'text-slate-800'}`}>{record.title}</h4>
              <p className={`text-xs ${isSelected ? 'text-blue-700' : 'text-slate-500'}`}>{record.type}</p>
            </div>
            
            {/* Custom Checkbox */}
            <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors ${
              isSelected ? 'bg-blue-600 border-blue-600' : 'border-slate-300'
            }`}>
              {isSelected && (
                <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default RecordSelector;
