import React from 'react';
import { FiTrendingUp, FiTrendingDown } from 'react-icons/fi';

const StatCard = ({ title, count, icon: Icon, trend, isPositive, colorClass }) => {
  return (
    <div className="glass-card hover-card rounded-2xl p-5 flex flex-col relative overflow-hidden group">
      <div className={`absolute top-0 right-0 w-24 h-24 -mr-8 -mt-8 rounded-full opacity-10 transition-transform group-hover:scale-150 ${colorClass}`}></div>
      
      <div className="flex justify-between items-start mb-4">
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${colorClass} bg-opacity-20 text-xl`}>
          <Icon className="text-current" />
        </div>
        <div className={`flex items-center gap-1 text-sm font-medium px-2 py-1 rounded-full ${isPositive ? 'bg-green-50 text-green-600' : 'bg-blue-50 text-blue-600'}`}>
          {isPositive ? <FiTrendingUp /> : <FiTrendingDown />}
          <span>{trend}</span>
        </div>
      </div>
      
      <div>
        <h3 className="text-gray-500 text-sm font-medium mb-1">{title}</h3>
        <p className="text-3xl font-bold text-gray-800">{count}</p>
      </div>
    </div>
  );
};

export default StatCard;
