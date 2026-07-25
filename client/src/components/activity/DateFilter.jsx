import React from 'react';
import { FiCalendar, FiChevronDown } from 'react-icons/fi';

const DateFilter = () => {
  return (
    <div className="flex justify-between items-center mb-6">
      <h3 className="text-lg font-bold text-slate-800">Timeline</h3>
      
      <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm font-bold text-slate-700 hover:bg-slate-50 transition-colors shadow-sm">
        <FiCalendar className="text-blue-600" />
        Last 30 Days
        <FiChevronDown className="text-slate-400" />
      </button>
    </div>
  );
};

export default DateFilter;
