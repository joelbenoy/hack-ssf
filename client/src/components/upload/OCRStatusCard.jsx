import React from 'react';
import { FiCpu, FiCheckCircle } from 'react-icons/fi';

const OCRStatusCard = ({ status }) => {
  const isCompleted = status === 'Completed';

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm mb-6 flex items-center gap-4 animate-in fade-in duration-500">
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 transition-colors duration-500 ${isCompleted ? 'bg-green-50 text-green-500' : 'bg-blue-50 text-blue-500'}`}>
        {isCompleted ? <FiCheckCircle className="text-xl" /> : <FiCpu className="text-xl animate-pulse" />}
      </div>
      
      <div className="flex-1">
        <h4 className="text-sm font-bold text-slate-800 mb-1">AI Processing</h4>
        <div className="flex items-center gap-2">
          {!isCompleted && (
            <div className="flex gap-1">
              <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
              <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
              <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce"></div>
            </div>
          )}
          <span className={`text-sm font-medium ${isCompleted ? 'text-green-600' : 'text-blue-600'}`}>
            {status}
          </span>
        </div>
      </div>
    </div>
  );
};

export default OCRStatusCard;
