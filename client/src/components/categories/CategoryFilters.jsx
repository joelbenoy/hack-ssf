import React, { useState } from 'react';

const filters = ['All', 'Recent', 'Oldest', 'Verified', 'Shared', 'Favorites'];

const CategoryFilters = () => {
  const [active, setActive] = useState('All');

  return (
    <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide -mx-4 px-4 sm:mx-0 sm:px-0">
      {filters.map((filter) => (
        <button
          key={filter}
          onClick={() => setActive(filter)}
          className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all duration-300 ${
            active === filter
              ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
              : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50 hover:border-slate-300'
          }`}
        >
          {filter}
        </button>
      ))}
    </div>
  );
};

export default CategoryFilters;
