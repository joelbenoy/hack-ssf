import React, { useState } from 'react';
import { FiClock, FiX } from 'react-icons/fi';

const initialRecents = [
  { id: 1, term: 'Prescription Apollo', time: '10 mins ago' },
  { id: 2, term: 'Blood Test', time: '2 hours ago' },
  { id: 3, term: 'Paracetamol', time: 'Yesterday' },
  { id: 4, term: 'Insurance', time: 'Yesterday' },
  { id: 5, term: 'MRI Scan', time: '2 days ago' },
];

const RecentSearches = ({ onSelect }) => {
  const [recents, setRecents] = useState(initialRecents);

  const handleRemove = (e, id) => {
    e.stopPropagation();
    setRecents(recents.filter(r => r.id !== id));
  };

  if (recents.length === 0) return null;

  return (
    <div className="mb-8">
      <h3 className="text-sm font-semibold text-slate-500 mb-3">Recent Searches</h3>
      <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide -mx-4 px-4 sm:mx-0 sm:px-0">
        {recents.map(recent => (
          <div 
            key={recent.id}
            onClick={() => onSelect(recent.term)}
            className="flex-shrink-0 flex items-center gap-3 bg-white p-3 pr-4 rounded-xl border border-slate-200 shadow-sm cursor-pointer hover:border-blue-300 hover:shadow-md transition-all group min-w-[200px]"
          >
            <div className="w-8 h-8 rounded-lg bg-slate-50 text-slate-400 flex items-center justify-center group-hover:bg-blue-50 group-hover:text-blue-500 transition-colors">
              <FiClock />
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="text-sm font-bold text-slate-700 truncate group-hover:text-blue-700 transition-colors">{recent.term}</h4>
              <p className="text-xs text-slate-400">{recent.time}</p>
            </div>
            <button 
              onClick={(e) => handleRemove(e, recent.id)}
              className="p-1.5 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-md transition-colors"
            >
              <FiX />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentSearches;
