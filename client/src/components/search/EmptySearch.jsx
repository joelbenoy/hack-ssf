import React from 'react';
import { FiSearch, FiXCircle } from 'react-icons/fi';

const EmptySearch = ({ onClear }) => {
  return (
    <div className="bg-white rounded-3xl border border-slate-200 p-12 flex flex-col items-center justify-center text-center shadow-sm w-full">
      <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center text-slate-300 mb-6 shadow-inner relative">
        <FiSearch className="text-4xl" />
        <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-sm">
          <FiXCircle className="text-red-400 text-xl" />
        </div>
      </div>
      
      <h3 className="text-xl font-bold text-slate-800 mb-2">No Results Found</h3>
      <p className="text-slate-500 max-w-md mx-auto mb-8">
        We couldn't find any documents matching your search. Try adjusting your keyword or clearing the filters.
      </p>
      
      <button 
        onClick={onClear}
        className="px-6 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-xl transition-colors"
      >
        Clear Filters & Search
      </button>
    </div>
  );
};

export default EmptySearch;
