import React from 'react';
import { FiClock, FiFile, FiCheckCircle } from 'react-icons/fi';

const recentFiles = [
  { id: 1, name: 'Prescription_Dr_Smith.pdf', category: 'Prescription', time: '10 mins ago', status: 'Processed' },
  { id: 2, name: 'Lab_Report_Aster.pdf', category: 'Lab Report', time: '2 hours ago', status: 'Processed' },
  { id: 3, name: 'Hospital_Bill_City.pdf', category: 'Hospital Bill', time: 'Yesterday', status: 'Processed' },
];

const RecentUploads = () => {
  return (
    <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm mt-8">
      <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
        <FiClock className="text-slate-400" />
        Recent Uploads
      </h3>
      
      <div className="space-y-3">
        {recentFiles.map(file => (
          <div key={file.id} className="flex items-center gap-3 p-3 hover:bg-slate-50 rounded-xl transition-colors group">
            <div className="w-10 h-10 bg-blue-50 text-blue-500 rounded-lg flex items-center justify-center shrink-0">
              <FiFile />
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="text-sm font-semibold text-slate-700 truncate">{file.name}</h4>
              <div className="flex items-center gap-2 text-xs text-slate-500 mt-0.5">
                <span>{file.category}</span>
                <span>•</span>
                <span>{file.time}</span>
              </div>
            </div>
            <div className="text-green-500 bg-green-50 rounded-full p-1 border border-green-100">
              <FiCheckCircle className="text-sm" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentUploads;
