import React from 'react';
import { FiGrid, FiList } from 'react-icons/fi';

const ViewToggle = ({ view, onViewChange }) => {
  return (
    <div className="flex bg-slate-100 p-1 rounded-xl">
      <button
        onClick={() => onViewChange('grid')}
        className={`p-2 rounded-lg transition-all duration-200 ${
          view === 'grid' 
            ? 'bg-white text-blue-600 shadow-sm' 
            : 'text-slate-500 hover:text-slate-700'
        }`}
        title="Grid View"
      >
        <FiGrid />
      </button>
      <button
        onClick={() => onViewChange('list')}
        className={`p-2 rounded-lg transition-all duration-200 ${
          view === 'list' 
            ? 'bg-white text-blue-600 shadow-sm' 
            : 'text-slate-500 hover:text-slate-700'
        }`}
        title="List View"
      >
        <FiList />
      </button>
    </div>
  );
};

export default ViewToggle;
