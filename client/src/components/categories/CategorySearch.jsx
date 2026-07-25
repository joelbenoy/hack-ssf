import React from 'react';
import { FiSearch } from 'react-icons/fi';

const CategorySearch = ({ placeholder }) => {
  return (
    <div className="relative w-full">
      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
        <FiSearch className="text-slate-400 text-lg" />
      </div>
      <input
        type="text"
        className="block w-full pl-11 pr-4 py-3.5 bg-white border border-slate-200 rounded-2xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all shadow-sm"
        placeholder={placeholder || "Search..."}
      />
    </div>
  );
};

export default CategorySearch;
