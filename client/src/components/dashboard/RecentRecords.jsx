import React from 'react';
import { FiFileText, FiChevronRight, FiEye, FiDownload } from 'react-icons/fi';

const mockRecords = [
  { id: 1, type: 'Prescription', provider: 'Apollo Hospital', date: '20 Jul 2026', color: 'bg-blue-100 text-blue-600', badgeColor: 'bg-blue-50 text-blue-700 border-blue-200' },
  { id: 2, type: 'Lab Report', provider: 'Aster Labs', date: '18 Jul 2026', color: 'bg-teal-100 text-teal-600', badgeColor: 'bg-teal-50 text-teal-700 border-teal-200' },
  { id: 3, type: 'Pharmacy Bill', provider: 'Apollo Pharmacy', date: '16 Jul 2026', color: 'bg-green-100 text-green-600', badgeColor: 'bg-green-50 text-green-700 border-green-200' },
  { id: 4, type: 'Discharge Summary', provider: 'City Hospital', date: '02 Jun 2026', color: 'bg-purple-100 text-purple-600', badgeColor: 'bg-purple-50 text-purple-700 border-purple-200' },
];

const RecentRecords = () => {
  return (
    <div className="glass-card rounded-2xl p-6">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-bold text-gray-800">Recent Medical Records</h3>
        <button className="text-sm font-medium text-primary hover:text-blue-800 flex items-center gap-1">
          View All <FiChevronRight />
        </button>
      </div>
      
      <div className="space-y-4">
        {mockRecords.map((record) => (
          <div key={record.id} className="group flex items-center justify-between p-4 rounded-xl border border-gray-100 hover:border-blue-200 hover:shadow-md transition-all bg-gray-50/50 hover:bg-white cursor-pointer">
            <div className="flex items-center gap-4">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${record.color}`}>
                <FiFileText className="text-xl" />
              </div>
              
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <h4 className="font-semibold text-gray-800 group-hover:text-primary transition-colors">{record.provider}</h4>
                  <span className={`text-xs px-2 py-0.5 rounded-full border font-medium ${record.badgeColor}`}>
                    {record.type}
                  </span>
                </div>
                <p className="text-sm text-gray-500">{record.date}</p>
              </div>
            </div>
            
            <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
              <button className="p-2 text-gray-400 hover:text-primary hover:bg-blue-50 rounded-lg transition-colors">
                <FiEye />
              </button>
              <button className="p-2 text-gray-400 hover:text-primary hover:bg-blue-50 rounded-lg transition-colors hidden sm:block">
                <FiDownload />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentRecords;
