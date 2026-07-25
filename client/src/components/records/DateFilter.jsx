import React from 'react';
import { FiCalendar, FiChevronDown } from 'react-icons/fi';

const DateFilter = ({ activeDate, onDateChange }) => {
  return (
    <div className="relative group">
      <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors shadow-sm">
        <FiCalendar className="text-slate-400" />
        {activeDate}
        <FiChevronDown className="text-slate-400 ml-1" />
      </button>
      
      {/* Dropdown Menu (Hover for now) */}
      <div className="absolute right-0 mt-2 w-48 bg-white border border-slate-100 rounded-xl shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-20 py-2 origin-top-right transform scale-95 group-hover:scale-100">
        {['Any Time', 'Today', 'This Week', 'This Month', 'Custom Date'].map((option) => (
          <button
            key={option}
            onClick={() => onDateChange(option)}
            className={`w-full text-left px-4 py-2 text-sm hover:bg-slate-50 transition-colors ${
              activeDate === option ? 'text-blue-600 font-semibold bg-blue-50/50' : 'text-slate-700'
            }`}
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  );
};

export default DateFilter;
