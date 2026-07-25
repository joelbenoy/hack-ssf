import React from 'react';
import { FiCopy, FiEye, FiTrash2, FiClock, FiLink } from 'react-icons/fi';
import { BsQrCode } from 'react-icons/bs';

const mockShares = [
  { id: 1, recipient: 'Apollo Hospital', method: 'QR Code', records: 2, expiry: '24 Hours', status: 'Active' },
  { id: 2, recipient: 'Aster Labs', method: 'Secure Link', records: 1, expiry: '7 Days', status: 'Active' },
  { id: 3, recipient: 'Family Doctor', method: 'Email', records: 5, expiry: 'Expired', status: 'Expired' },
];

const ActiveShareCard = () => {
  return (
    <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm overflow-hidden">
      <h3 className="text-xl font-bold text-slate-800 mb-6">Active Shares</h3>
      
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-200">
              <th className="pb-3 text-xs font-bold uppercase tracking-wider text-slate-400">Recipient</th>
              <th className="pb-3 text-xs font-bold uppercase tracking-wider text-slate-400">Records</th>
              <th className="pb-3 text-xs font-bold uppercase tracking-wider text-slate-400">Method</th>
              <th className="pb-3 text-xs font-bold uppercase tracking-wider text-slate-400">Status & Expiry</th>
              <th className="pb-3 text-xs font-bold uppercase tracking-wider text-slate-400 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {mockShares.map((share) => (
              <tr key={share.id} className="border-b border-slate-100 last:border-0 hover:bg-slate-50 transition-colors group">
                <td className="py-4 font-bold text-slate-700">{share.recipient}</td>
                <td className="py-4 text-sm text-slate-500 font-medium">{share.records} Docs</td>
                <td className="py-4">
                  <div className="flex items-center gap-2 text-sm text-slate-600 font-medium">
                    {share.method === 'QR Code' ? <BsQrCode className="text-blue-500" /> : <FiLink className="text-teal-500" />}
                    {share.method}
                  </div>
                </td>
                <td className="py-4">
                  <div className="flex items-center gap-2">
                    <span className={`px-2.5 py-1 text-xs font-bold rounded-md border ${
                      share.status === 'Active' 
                        ? 'bg-green-50 text-green-600 border-green-200' 
                        : 'bg-red-50 text-red-600 border-red-200'
                    }`}>
                      {share.status}
                    </span>
                    {share.status === 'Active' && <span className="text-xs text-slate-400 font-medium flex items-center gap-1"><FiClock /> {share.expiry}</span>}
                  </div>
                </td>
                <td className="py-4 text-right">
                  <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors" title="View Details"><FiEye /></button>
                    <button className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors" title="Copy Link"><FiCopy /></button>
                    <button className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors" title="Revoke Access"><FiTrash2 /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ActiveShareCard;
