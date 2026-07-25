import React from 'react';

const tabs = [
  'All Records', 'Prescription', 'Lab Reports', 'Hospital Bills', 'Insurance', 'Radiology', 'Vaccination', 'Other'
];

const RecordTabs = ({ activeTab, setActiveTab }) => {
  return (
    <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide mb-6 -mx-4 px-4 sm:mx-0 sm:px-0">
      {tabs.map((tab) => (
        <button
          key={tab}
          onClick={() => setActiveTab(tab)}
          className={`px-5 py-2.5 rounded-xl text-sm font-bold whitespace-nowrap transition-all duration-300 ${
            activeTab === tab
              ? 'bg-slate-800 text-white shadow-md'
              : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50 hover:border-slate-300'
          }`}
        >
          {tab}
        </button>
      ))}
    </div>
  );
};

export default RecordTabs;
