import React from 'react';
import { FiFileText, FiActivity, FiBriefcase, FiArchive, FiShield, FiHeart } from 'react-icons/fi';

const categories = [
  { name: 'Prescriptions', count: 42, icon: FiFileText, color: 'from-blue-500 to-blue-600' },
  { name: 'Lab Reports', count: 18, icon: FiActivity, color: 'from-teal-500 to-teal-600' },
  { name: 'Pharmacy Bills', count: 36, icon: FiBriefcase, color: 'from-green-500 to-green-600' },
  { name: 'Hospital Bills', count: 12, icon: FiArchive, color: 'from-indigo-500 to-indigo-600' },
  { name: 'Vaccinations', count: 8, icon: FiShield, color: 'from-purple-500 to-purple-600' },
  { name: 'Insurance', count: 5, icon: FiHeart, color: 'from-rose-500 to-rose-600' },
];

const CategoriesGrid = () => {
  return (
    <div className="glass-card rounded-2xl p-6">
      <h3 className="text-lg font-bold text-gray-800 mb-6">Medical Categories</h3>
      
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {categories.map((category) => (
          <div key={category.name} className="group relative overflow-hidden rounded-xl cursor-pointer hover-card border border-gray-100">
            <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>
            
            <div className="relative p-5 z-10 flex flex-col h-full bg-white group-hover:bg-transparent transition-colors duration-300">
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center mb-4 bg-gray-50 group-hover:bg-white/20 transition-colors`}>
                <category.icon className="text-xl text-gray-600 group-hover:text-white transition-colors" />
              </div>
              <h4 className="font-semibold text-gray-800 group-hover:text-white transition-colors">{category.name}</h4>
              <p className="text-xs text-gray-500 mt-1 group-hover:text-white/80 transition-colors">{category.count} Files</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CategoriesGrid;
