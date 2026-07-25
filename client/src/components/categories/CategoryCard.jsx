import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';

const CategoryCard = ({ category }) => {
  const navigate = useNavigate();
  const Icon = category.icon;

  const handleNavigate = () => {
    navigate(`/dashboard/categories/${category.id}`);
  };

  return (
    <div 
      onClick={handleNavigate}
      className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer group relative overflow-hidden flex flex-col h-full"
    >
      {/* Decorative gradient blur */}
      <div className={`absolute top-0 right-0 w-32 h-32 -mr-12 -mt-12 rounded-full blur-3xl opacity-0 group-hover:opacity-60 transition-opacity ${category.bgClass} mix-blend-multiply`}></div>
      
      <div className="flex justify-between items-start mb-4 relative z-10">
        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${category.bgClass} ${category.colorClass} border border-white/50 shadow-inner group-hover:scale-110 transition-transform duration-300`}>
          <Icon className="text-2xl" />
        </div>
        <span className="bg-slate-50 text-slate-600 text-xs font-bold px-2.5 py-1 rounded-full border border-slate-100">
          {category.count} Records
        </span>
      </div>

      <div className="relative z-10 flex-1">
        <h3 className="text-lg font-bold text-slate-800 mb-1 group-hover:text-blue-600 transition-colors">
          {category.name}
        </h3>
        <p className="text-sm text-slate-500 mb-4 line-clamp-2">
          {category.description}
        </p>
      </div>

      <div className="relative z-10 mt-auto pt-4 border-t border-slate-50 flex items-center justify-between">
        <span className="text-[10px] uppercase tracking-wider font-semibold text-slate-400">
          Updated {category.lastUpdated}
        </span>
        
        <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-blue-600 group-hover:text-white transition-colors">
          <FiArrowRight className="group-hover:translate-x-0.5 transition-transform" />
        </div>
      </div>
      
      {/* Subtle Progress Bar Bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-slate-50">
        <div 
          className={`h-full ${category.colorClass.replace('text-', 'bg-')} opacity-50 group-hover:opacity-100 transition-all duration-500`}
          style={{ width: `${Math.min(100, (category.count / 20) * 100)}%` }} // Just a mock visualization
        ></div>
      </div>
    </div>
  );
};

export default CategoryCard;
