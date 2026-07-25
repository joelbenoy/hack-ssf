import React from 'react';
import { FiZap } from 'react-icons/fi';

const templates = [
  'Emergency Records', 'Insurance Documents', 'Hospital Visit', 'Lab Reports', 'Annual Checkup'
];

const QuickTemplates = () => {
  return (
    <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm mb-6">
      <div className="flex items-center gap-2 mb-4">
        <FiZap className="text-amber-500" />
        <h3 className="text-lg font-bold text-slate-800">Quick Share Templates</h3>
      </div>
      
      <div className="flex flex-wrap gap-2">
        {templates.map(template => (
          <button
            key={template}
            className="px-4 py-2 rounded-xl text-sm font-semibold bg-amber-50 text-amber-700 border border-amber-200 hover:bg-amber-500 hover:text-white hover:border-amber-500 hover:shadow-md transition-all"
          >
            {template}
          </button>
        ))}
      </div>
    </div>
  );
};

export default QuickTemplates;
