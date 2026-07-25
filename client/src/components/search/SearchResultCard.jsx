import React from 'react';
import { FiFileText, FiEye, FiDownload, FiShare2 } from 'react-icons/fi';

const SearchResultCard = ({ result, highlightQuery }) => {
  // Simple highlighter for mock purposes
  const highlightText = (text, query) => {
    if (!query) return text;
    const parts = text.split(new RegExp(`(${query})`, 'gi'));
    return (
      <span>
        {parts.map((part, i) => 
          part.toLowerCase() === query.toLowerCase() 
            ? <span key={i} className="bg-yellow-200 text-yellow-900 font-bold px-0.5 rounded">{part}</span> 
            : part
        )}
      </span>
    );
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group">
      <div className="flex flex-col sm:flex-row gap-5">
        
        {/* Icon / Thumbnail */}
        <div className="w-16 h-16 rounded-xl bg-blue-50 text-blue-500 flex items-center justify-center shrink-0 border border-blue-100 group-hover:scale-105 transition-transform">
          <FiFileText className="text-3xl" />
        </div>
        
        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 mb-2">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="bg-slate-100 text-slate-600 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md border border-slate-200">
                  {result.category}
                </span>
                <span className="text-xs font-semibold text-slate-400">{result.date}</span>
              </div>
              <h3 className="text-lg font-bold text-slate-800 truncate group-hover:text-blue-600 transition-colors">
                {highlightText(result.title, highlightQuery)}
              </h3>
            </div>
            
            {/* Actions */}
            <div className="flex items-center gap-1.5 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity hidden sm:flex">
              <button className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors" title="Preview">
                <FiEye />
              </button>
              <button className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors" title="Download">
                <FiDownload />
              </button>
              <button className="p-2 text-slate-400 hover:text-teal-600 hover:bg-teal-50 rounded-lg transition-colors" title="Share">
                <FiShare2 />
              </button>
            </div>
          </div>
          
          <div className="flex flex-wrap items-center gap-4 text-sm font-medium text-slate-500 mb-3">
            <span className="flex items-center gap-1 text-slate-600">
              <span className="w-2 h-2 rounded-full bg-blue-400"></span>
              {highlightText(result.hospital, highlightQuery)}
            </span>
            {result.doctor && (
              <>
                <span className="text-slate-300">•</span>
                <span>{highlightText(result.doctor, highlightQuery)}</span>
              </>
            )}
          </div>
          
          <p className="text-sm text-slate-500 line-clamp-2">
            {highlightText(result.description, highlightQuery)}
          </p>
          
          {/* Mobile Actions */}
          <div className="flex items-center gap-2 mt-4 sm:hidden">
            <button className="flex-1 flex items-center justify-center gap-2 py-2 text-xs font-semibold bg-slate-50 hover:bg-slate-100 text-slate-600 rounded-lg">
              <FiEye /> Preview
            </button>
            <button className="flex-1 flex items-center justify-center gap-2 py-2 text-xs font-semibold bg-slate-50 hover:bg-slate-100 text-slate-600 rounded-lg">
              <FiDownload /> Download
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchResultCard;
