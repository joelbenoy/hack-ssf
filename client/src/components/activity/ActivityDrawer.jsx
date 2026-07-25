import React from 'react';
import { FiX, FiFileText, FiCalendar, FiClock, FiUser, FiInfo, FiExternalLink } from 'react-icons/fi';

const ActivityDrawer = ({ activity, isOpen, onClose }) => {
  if (!isOpen || !activity) return null;

  return (
    <>
      {/* Backdrop overlay */}
      <div 
        className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-40 animate-in fade-in duration-200"
        onClick={onClose}
      />
      
      {/* Drawer */}
      <div className="fixed inset-y-0 right-0 w-full max-w-md bg-white shadow-2xl z-50 flex flex-col animate-in slide-in-from-right duration-300 border-l border-slate-200">
        
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-100 bg-slate-50">
          <div>
            <h3 className="text-lg font-bold text-slate-800">Activity Details</h3>
            <p className="text-sm text-slate-500 font-medium">Recorded securely in your vault.</p>
          </div>
          <button 
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-colors"
          >
            <FiX className="text-xl" />
          </button>
        </div>
        
        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 mb-6 text-center">
            <div className="w-16 h-16 bg-white rounded-2xl shadow-sm border border-slate-100 flex items-center justify-center text-blue-500 text-3xl mx-auto mb-4">
              <FiFileText />
            </div>
            <h4 className="font-bold text-slate-800 text-lg mb-1">{activity.document}</h4>
            <span className="bg-slate-200 text-slate-700 text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-md">
              {activity.category || 'General'}
            </span>
          </div>

          <h4 className="font-bold text-slate-800 mb-4 px-1">Metadata</h4>
          
          <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden mb-6">
            <div className="flex items-center gap-3 p-4 border-b border-slate-100">
              <FiInfo className="text-slate-400 shrink-0 text-lg" />
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-0.5">Action Type</p>
                <p className="text-sm font-bold text-slate-700">{activity.type}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-4 border-b border-slate-100">
              <FiCalendar className="text-slate-400 shrink-0 text-lg" />
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-0.5">Date</p>
                <p className="text-sm font-bold text-slate-700">{activity.date}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-4 border-b border-slate-100">
              <FiClock className="text-slate-400 shrink-0 text-lg" />
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-0.5">Time</p>
                <p className="text-sm font-bold text-slate-700">{activity.time}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-4">
              <FiUser className="text-slate-400 shrink-0 text-lg" />
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-0.5">Performed By</p>
                <p className="text-sm font-bold text-slate-700">You</p>
              </div>
            </div>
          </div>
          
          <h4 className="font-bold text-slate-800 mb-4 px-1">Description</h4>
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4">
            <p className="text-sm text-slate-600 font-medium leading-relaxed">{activity.description}</p>
          </div>
          
        </div>
        
        {/* Footer */}
        <div className="p-6 border-t border-slate-100 bg-white">
          <button className="w-full flex items-center justify-center gap-2 py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-lg shadow-blue-500/20 transition-all hover:-translate-y-0.5">
            View Related Record <FiExternalLink />
          </button>
        </div>

      </div>
    </>
  );
};

export default ActivityDrawer;
