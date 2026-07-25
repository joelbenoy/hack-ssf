import React from 'react';
import { FiLink, FiClock, FiCheckCircle, FiXCircle } from 'react-icons/fi';

const shareLinks = [
  { id: 1, target: 'Apollo Hospital', status: 'Active', expires: 'Expires in 2 Hours', active: true },
  { id: 2, target: 'Dr. Sarah Smith', status: 'Active', expires: 'Expires in 1 Day', active: true },
  { id: 3, target: 'Insurance Company', status: 'Expired', expires: 'Expired Yesterday', active: false },
];

const SharePreview = () => {
  return (
    <div className="glass-card rounded-2xl p-6">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-bold text-gray-800">Active Share Links</h3>
        <button className="text-sm font-medium text-teal-600 hover:text-teal-800">Manage</button>
      </div>
      
      <div className="space-y-3">
        {shareLinks.map((link) => (
          <div key={link.id} className={`p-4 rounded-xl border flex items-center justify-between ${link.active ? 'border-teal-100 bg-teal-50/30' : 'border-gray-100 bg-gray-50'}`}>
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center ${link.active ? 'bg-teal-100 text-teal-600' : 'bg-gray-200 text-gray-500'}`}>
                <FiLink />
              </div>
              <div>
                <h4 className={`font-semibold ${link.active ? 'text-gray-800' : 'text-gray-500'}`}>{link.target}</h4>
                <div className="flex items-center gap-1 mt-0.5">
                  <FiClock className={`text-xs ${link.active ? 'text-orange-500' : 'text-gray-400'}`} />
                  <span className={`text-xs ${link.active ? 'text-orange-600 font-medium' : 'text-gray-500'}`}>{link.expires}</span>
                </div>
              </div>
            </div>
            
            <div>
              {link.active ? (
                <span className="flex items-center gap-1 text-xs font-medium text-green-600 bg-green-50 px-2 py-1 rounded-md border border-green-100">
                  <FiCheckCircle /> Active
                </span>
              ) : (
                <span className="flex items-center gap-1 text-xs font-medium text-gray-500 bg-white px-2 py-1 rounded-md border border-gray-200">
                  <FiXCircle /> Expired
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SharePreview;
