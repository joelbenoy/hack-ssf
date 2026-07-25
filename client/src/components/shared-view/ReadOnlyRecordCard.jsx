import React from 'react';
import { FiFileText, FiEye, FiDownload, FiPrinter } from 'react-icons/fi';

const ReadOnlyRecordCard = ({ record, onView, allowDownload }) => {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 flex-1 w-full min-w-0">
        
        <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-500 flex items-center justify-center shrink-0 border border-blue-100">
          <FiFileText className="text-2xl" />
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <span className="bg-slate-100 text-slate-600 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md border border-slate-200">
              {record.category}
            </span>
            <span className="bg-green-50 text-green-600 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md border border-green-200">
              Verified
            </span>
          </div>
          <h3 className="text-lg font-bold text-slate-800 truncate mb-1">{record.title}</h3>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-slate-500">
            <span className="text-slate-700">{record.hospital}</span>
            <span className="text-slate-300">•</span>
            <span>{record.doctor}</span>
            <span className="text-slate-300">•</span>
            <span>{record.date}</span>
          </div>
        </div>
      </div>
      
      <div className="flex items-center gap-2 w-full sm:w-auto">
        <button 
          onClick={() => onView(record)}
          className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2 bg-blue-50 hover:bg-blue-100 text-blue-700 font-bold rounded-xl transition-colors"
        >
          <FiEye /> View
        </button>
        {allowDownload && (
          <button className="flex items-center justify-center p-2.5 bg-slate-50 hover:bg-slate-100 text-slate-600 font-bold rounded-xl border border-slate-200 transition-colors" title="Download">
            <FiDownload />
          </button>
        )}
        <button className="flex items-center justify-center p-2.5 bg-slate-50 hover:bg-slate-100 text-slate-600 font-bold rounded-xl border border-slate-200 transition-colors" title="Print">
          <FiPrinter />
        </button>
      </div>
    </div>
  );
};

export default ReadOnlyRecordCard;
