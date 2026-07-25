import React from 'react';

const filters = [
  'All Activity', 'Uploads', 'Downloads', 'Shares', 'QR Generated', 'Viewed', 'Edited', 'Deleted', 'Favorites'
];

const FilterChips = ({ activeFilter, setActiveFilter }) => {
  return (
    <div className="flex gap-2 overflow-x-auto pb-4 scrollbar-hide mb-2 -mx-4 px-4 sm:mx-0 sm:px-0">
      {filters.map((filter) => (
        <button
          key={filter}
          onClick={() => setActiveFilter(filter)}
          className={`px-4 py-2 rounded-xl text-sm font-bold whitespace-nowrap transition-all duration-300 ${
            activeFilter === filter
              ? 'bg-slate-800 text-white shadow-md'
              : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50 hover:border-slate-300'
          }`}
        >
          {filter}
        </button>
      ))}
    </div>
  );
};

export default FilterChips;
