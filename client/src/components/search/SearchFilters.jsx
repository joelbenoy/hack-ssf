import React, { useState } from 'react';
import { FiChevronDown, FiChevronUp } from 'react-icons/fi';

const filterCategories = [
  {
    title: 'Category',
    options: ['Prescription', 'Lab Report', 'Hospital Bill', 'Insurance', 'Vaccination', 'Radiology', 'Other']
  },
  {
    title: 'Hospital',
    options: ['Apollo Hospital', 'Aster Clinic', 'City Hospital', 'Medical Store']
  },
  {
    title: 'Date',
    options: ['Today', 'Last Week', 'Last Month', 'Custom']
  },
  {
    title: 'Status',
    options: ['Verified', 'Shared', 'Recently Added', 'Favorites']
  },
  {
    title: 'File Type',
    options: ['PDF', 'Image']
  }
];

const FilterSection = ({ title, options }) => {
  const [isOpen, setIsOpen] = useState(true);
  
  return (
    <div className="py-4 border-b border-slate-100 last:border-0">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between text-sm font-bold text-slate-800 hover:text-blue-600 transition-colors"
      >
        {title}
        {isOpen ? <FiChevronUp className="text-slate-400" /> : <FiChevronDown className="text-slate-400" />}
      </button>
      
      {isOpen && (
        <div className="mt-3 space-y-2">
          {options.map(option => (
            <label key={option} className="flex items-center gap-3 cursor-pointer group">
              <div className="relative flex items-center justify-center w-4 h-4">
                <input type="checkbox" className="peer appearance-none w-4 h-4 border border-slate-300 rounded cursor-pointer checked:bg-blue-600 checked:border-blue-600 transition-colors" />
                <svg className="absolute w-3 h-3 text-white opacity-0 peer-checked:opacity-100 pointer-events-none transition-opacity" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              </div>
              <span className="text-sm text-slate-600 group-hover:text-slate-900 transition-colors">{option}</span>
            </label>
          ))}
        </div>
      )}
    </div>
  );
};

const SearchFilters = () => {
  return (
    <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm sticky top-6">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-lg font-bold text-slate-800">Filters</h3>
        <button className="text-xs font-semibold text-blue-600 hover:text-blue-800 transition-colors">Clear All</button>
      </div>
      
      <div className="space-y-1">
        {filterCategories.map(section => (
          <FilterSection key={section.title} title={section.title} options={section.options} />
        ))}
      </div>
    </div>
  );
};

export default SearchFilters;
