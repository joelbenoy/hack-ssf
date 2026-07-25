import React from 'react';
import { FiActivity, FiSearch } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';

const EmptyState = ({ isSearch }) => {
  const navigate = useNavigate();
  
  return (
    <div className="bg-white rounded-3xl border border-slate-200 p-12 flex flex-col items-center justify-center text-center shadow-sm w-full my-8">
      <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center text-slate-300 mb-6 shadow-inner relative">
        {isSearch ? <FiSearch className="text-4xl" /> : <FiActivity className="text-4xl" />}
      </div>
      
      <h3 className="text-xl font-bold text-slate-800 mb-2">
        {isSearch ? 'No Activity Found' : 'No Activity Yet'}
      </h3>
      <p className="text-slate-500 max-w-md mx-auto mb-8">
        {isSearch 
          ? 'We couldn\'t find any activity matching your current filters or search query. Try adjusting them.' 
          : 'Your activity history will appear here once you start uploading, sharing, or viewing records.'}
      </p>
      
      {!isSearch && (
        <button 
          onClick={() => navigate('/dashboard/upload')}
          className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl shadow-lg shadow-blue-500/20 hover:-translate-y-0.5 transition-all"
        >
          Upload Your First Record
        </button>
      )}
    </div>
  );
};

export default EmptyState;
