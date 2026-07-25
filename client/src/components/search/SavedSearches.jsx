import React from 'react';
import { FiBookmark, FiSearch } from 'react-icons/fi';

const savedQueries = [
  { id: 1, title: 'Blood Reports', count: 12, keyword: 'Blood Test' },
  { id: 2, title: 'Insurance Docs', count: 3, keyword: 'Insurance' },
  { id: 3, title: 'Apollo Records', count: 8, keyword: 'Apollo Hospital' },
  { id: 4, title: 'Recent Prescriptions', count: 5, keyword: 'Prescription' },
];

const SavedSearches = ({ onSelect }) => {
  return (
    <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm mb-6">
      <div className="flex items-center gap-2 mb-4">
        <FiBookmark className="text-blue-500 text-lg" />
        <h3 className="text-lg font-bold text-slate-800">Saved Searches</h3>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {savedQueries.map(query => (
          <div key={query.id} className="p-4 rounded-2xl border border-slate-100 bg-slate-50 hover:bg-white hover:border-blue-200 hover:shadow-md transition-all group">
            <h4 className="font-bold text-slate-800 mb-1">{query.title}</h4>
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-500">{query.count} Results</span>
              <button 
                onClick={() => onSelect(query.keyword)}
                className="flex items-center gap-1.5 text-xs font-bold text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity bg-blue-50 px-2 py-1 rounded-md"
              >
                <FiSearch /> Run Search
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SavedSearches;
