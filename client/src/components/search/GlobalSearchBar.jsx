import React, { useState } from 'react';
import { FiSearch, FiMic } from 'react-icons/fi';
import SearchSuggestion from './SearchSuggestion';

const GlobalSearchBar = ({ query, setQuery, onSearch }) => {
  const [isFocused, setIsFocused] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) onSearch(query);
  };

  return (
    <div className="relative w-full max-w-4xl mx-auto z-40">
      <form 
        onSubmit={handleSubmit}
        className={`relative flex items-center w-full bg-white rounded-3xl border transition-all duration-300 ${
          isFocused 
            ? 'border-blue-400 shadow-lg shadow-blue-500/10 ring-4 ring-blue-50' 
            : 'border-slate-200 shadow-sm hover:shadow-md'
        }`}
      >
        <div className="pl-6 pr-3 text-slate-400">
          <FiSearch className="text-2xl" />
        </div>
        
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setTimeout(() => setIsFocused(false), 200)}
          placeholder="Search prescriptions, reports, hospitals, medicines..."
          className="flex-1 py-5 bg-transparent border-none focus:outline-none text-slate-800 text-lg placeholder:text-slate-400"
        />
        
        <div className="flex items-center gap-3 pr-4">
          <div className="hidden sm:flex items-center gap-1 text-xs font-semibold text-slate-400 bg-slate-50 px-2.5 py-1.5 rounded-lg border border-slate-200">
            <span>Ctrl</span>
            <span>+</span>
            <span>K</span>
          </div>
          <button 
            type="button" 
            className="w-10 h-10 rounded-full flex items-center justify-center text-slate-400 hover:text-blue-600 hover:bg-blue-50 transition-colors"
            title="Voice Search"
          >
            <FiMic className="text-xl" />
          </button>
        </div>
      </form>

      {/* Render Suggestions when focused and typing */}
      {isFocused && query.length > 0 && (
        <SearchSuggestion query={query} onSelect={(q) => {
          setQuery(q);
          onSearch(q);
        }} />
      )}
    </div>
  );
};

export default GlobalSearchBar;
