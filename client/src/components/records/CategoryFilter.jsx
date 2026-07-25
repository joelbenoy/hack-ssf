import React from 'react';

const categories = [
  'All',
  'Prescription',
  'Lab Report',
  'Hospital Bill',
  'Pharmacy Bill',
  'Insurance',
  'Vaccination',
  'Discharge Summary',
  'Scan'
];

const CategoryFilter = ({ activeCategory, onCategoryChange }) => {
  return (
    <div className="w-full overflow-x-auto pb-2 scrollbar-hide -mx-4 px-4 sm:mx-0 sm:px-0">
      <div className="flex gap-2 min-w-max">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => onCategoryChange(category)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
              activeCategory === category
                ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50 hover:border-slate-300'
            }`}
          >
            {category}
          </button>
        ))}
      </div>
    </div>
  );
};

export default CategoryFilter;
