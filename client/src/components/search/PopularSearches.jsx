import React from 'react';

const popularTerms = [
  'Blood Test', 'Prescription', 'Apollo Hospital', 'MRI', 
  'Insurance', 'Diabetes', 'Vaccination', 'July 2026'
];

const PopularSearches = ({ onSelect }) => {
  return (
    <div className="mb-8">
      <h3 className="text-sm font-semibold text-slate-500 mb-3">Popular Searches</h3>
      <div className="flex flex-wrap gap-2">
        {popularTerms.map(term => (
          <button
            key={term}
            onClick={() => onSelect(term)}
            className="px-4 py-2 rounded-xl text-sm font-medium bg-white text-slate-600 border border-slate-200 hover:bg-slate-50 hover:border-blue-300 hover:text-blue-600 hover:shadow-sm transition-all"
          >
            {term}
          </button>
        ))}
      </div>
    </div>
  );
};

export default PopularSearches;
