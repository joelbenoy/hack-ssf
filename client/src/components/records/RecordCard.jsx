import React from 'react';
import { FiEye, FiDownload, FiShare2, FiTrash2, FiFileText, FiActivity, FiArchive, FiImage, FiShield } from 'react-icons/fi';

const categoryConfig = {
  'Prescription': { icon: FiFileText, color: 'text-blue-600', bg: 'bg-blue-50', border: 'border-blue-100' },
  'Lab Report': { icon: FiActivity, color: 'text-teal-600', bg: 'bg-teal-50', border: 'border-teal-100' },
  'Hospital Bill': { icon: FiArchive, color: 'text-indigo-600', bg: 'bg-indigo-50', border: 'border-indigo-100' },
  'Pharmacy Bill': { icon: FiArchive, color: 'text-purple-600', bg: 'bg-purple-50', border: 'border-purple-100' },
  'Insurance': { icon: FiShield, color: 'text-emerald-600', bg: 'bg-emerald-50', border: 'border-emerald-100' },
  'Scan': { icon: FiImage, color: 'text-rose-600', bg: 'bg-rose-50', border: 'border-rose-100' }
};

const RecordCard = ({ record, onPreview, onDelete, isSelected, onToggleSelect, onShare }) => {
  const config = categoryConfig[record.category] || categoryConfig['Prescription'];
  const Icon = config.icon;

  return (
    <div className={`bg-white rounded-2xl border ${isSelected ? 'border-blue-500 ring-2 ring-blue-500/10 shadow-md shadow-blue-500/5' : 'border-slate-200'} shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col group relative`}>
      {/* Selection Checkbox */}
      <div className="absolute top-4 left-4 z-20">
        <input 
          type="checkbox" 
          checked={isSelected}
          onChange={() => onToggleSelect(record.id)}
          className="w-5 h-5 text-blue-600 bg-white border-slate-300 rounded-lg focus:ring-blue-500 cursor-pointer transition-all hover:scale-105"
        />
      </div>

      {/* Decorative gradient blur */}
      <div className={`absolute top-0 right-0 w-24 h-24 -mr-8 -mt-8 rounded-full blur-2xl opacity-0 group-hover:opacity-40 transition-opacity ${config.bg} mix-blend-multiply`}></div>
      
      <div className="p-5 flex-1 z-10">
        {/* Top Header */}
        <div className="flex justify-between items-start mb-4">
          <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${config.bg} ${config.color} border ${config.border}`}>
            <Icon className="text-xl" />
          </div>
          <div className="flex flex-col items-end gap-1">
            <span className={`text-[10px] uppercase font-bold tracking-wider px-2.5 py-1 rounded-full ${config.bg} ${config.color}`}>
              {record.category}
            </span>
            {record.isShared && (
              <span className="text-[10px] font-semibold text-green-600 bg-green-50 px-2 py-0.5 rounded-full border border-green-100">
                Shared
              </span>
            )}
          </div>
        </div>

        {/* Content */}
        <div>
          <h3 className="font-bold text-slate-800 text-lg mb-1 truncate" title={record.name}>{record.name}</h3>
          <p className="text-sm font-medium text-slate-600 mb-0.5 truncate">{record.provider}</p>
          <div className="flex items-center justify-between mt-3">
            <span className="text-xs font-semibold text-slate-400 bg-slate-50 px-2 py-1 rounded-md border border-slate-100">{record.date}</span>
            <span className="text-xs text-slate-500 truncate max-w-[120px]">{record.summary}</span>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="grid grid-cols-4 border-t border-slate-100 bg-slate-50 divide-x divide-slate-100 z-10 relative">
        <button 
          onClick={() => onPreview(record)}
          className="py-3 flex items-center justify-center text-slate-500 hover:text-blue-600 hover:bg-blue-50 transition-colors tooltip-trigger relative"
          title="Preview"
        >
          <FiEye className="text-lg" />
        </button>
        <button 
          className="py-3 flex items-center justify-center text-slate-500 hover:text-teal-600 hover:bg-teal-50 transition-colors"
          title="Download"
        >
          <FiDownload className="text-lg" />
        </button>
        <button 
          onClick={() => onShare(record.id)}
          className="py-3 flex items-center justify-center text-slate-500 hover:text-green-600 hover:bg-green-50 transition-colors"
          title="Share"
        >
          <FiShare2 className="text-lg" />
        </button>
        <button 
          onClick={() => onDelete(record)}
          className="py-3 flex items-center justify-center text-slate-500 hover:text-red-600 hover:bg-red-50 transition-colors"
          title="Delete"
        >
          <FiTrash2 className="text-lg" />
        </button>
      </div>
    </div>
  );
};

export default RecordCard;
