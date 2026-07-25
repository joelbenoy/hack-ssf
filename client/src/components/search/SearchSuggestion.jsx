import React from 'react';
import { FiSearch } from 'react-icons/fi';

const SearchSuggestion = ({ query, onSelect }) => {
  // Mock generating suggestions based on query
  const suggestions = [
    query,
    `${query} July`,
    `${query} Apollo`,
    `${query} Fever`,
  ];

  return (
    <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-slate-200 rounded-2xl shadow-xl overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
      <div className="px-4 py-3 bg-slate-50 border-b border-slate-100 text-xs font-semibold text-slate-500 uppercase tracking-wider">
        Did you mean
      </div>
      <ul className="py-2">
        {suggestions.map((suggestion, idx) => (
          <li key={idx}>
            <button 
              onClick={() => onSelect(suggestion)}
              className="w-full text-left px-5 py-3 hover:bg-blue-50 flex items-center gap-3 transition-colors group"
            >
              <FiSearch className="text-slate-400 group-hover:text-blue-500" />
              <span className="text-slate-700 font-medium group-hover:text-blue-700">
                {/* Bold the matching part for realism */}
                <span className="font-bold">{query}</span>{suggestion.slice(query.length)}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default SearchSuggestion;
