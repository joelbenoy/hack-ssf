import React from 'react';
import { FiFileText, FiActivity, FiArchive, FiShield, FiDroplet, FiFolderPlus } from 'react-icons/fi';

const categories = [
  { id: 'prescription', name: 'Prescription', icon: FiFileText, color: 'text-blue-600', bg: 'bg-blue-50', hover: 'hover:border-blue-300 hover:shadow-blue-500/10' },
  { id: 'lab', name: 'Lab Report', icon: FiActivity, color: 'text-teal-600', bg: 'bg-teal-50', hover: 'hover:border-teal-300 hover:shadow-teal-500/10' },
  { id: 'bill', name: 'Hospital Bill', icon: FiArchive, color: 'text-indigo-600', bg: 'bg-indigo-50', hover: 'hover:border-indigo-300 hover:shadow-indigo-500/10' },
  { id: 'insurance', name: 'Insurance', icon: FiShield, color: 'text-emerald-600', bg: 'bg-emerald-50', hover: 'hover:border-emerald-300 hover:shadow-emerald-500/10' },
  { id: 'vaccination', name: 'Vaccination', icon: FiDroplet, color: 'text-purple-600', bg: 'bg-purple-50', hover: 'hover:border-purple-300 hover:shadow-purple-500/10' },
  { id: 'other', name: 'Other Documents', icon: FiFolderPlus, color: 'text-slate-600', bg: 'bg-slate-100', hover: 'hover:border-slate-300 hover:shadow-slate-500/10' },
];

const CategorySelector = ({ selectedCategory, onSelect }) => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
      {categories.map((cat) => {
        const Icon = cat.icon;
        const isSelected = selectedCategory === cat.id;
        
        return (
          <button
            key={cat.id}
            onClick={() => onSelect(cat.id)}
            className={`flex flex-col items-center justify-center p-4 rounded-2xl border transition-all duration-300 group ${
              isSelected 
                ? `border-blue-500 shadow-md ${cat.bg}` 
                : `border-slate-200 bg-white shadow-sm ${cat.hover}`
            }`}
          >
            <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-3 transition-transform duration-300 group-hover:scale-110 ${cat.bg} ${cat.color} ${isSelected ? 'shadow-inner' : ''}`}>
              <Icon className="text-xl" />
            </div>
            <span className={`text-sm font-semibold text-center ${isSelected ? 'text-slate-900' : 'text-slate-600'}`}>
              {cat.name}
            </span>
          </button>
        );
      })}
    </div>
  );
};

export default CategorySelector;
