import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  FiHome, FiFolder, FiGrid, FiSearch, FiShare2, 
  FiActivity, FiHeart, FiUser, FiSettings 
} from 'react-icons/fi';

const menuItems = [
  { name: 'Dashboard', icon: FiHome, path: '/dashboard' },
  { name: 'My Records', icon: FiFolder, path: '/dashboard/records' },
  { name: 'Categories', icon: FiGrid, path: '/dashboard/categories' },
  { name: 'Search', icon: FiSearch, path: '/dashboard/search' },
  { name: 'Share Center', icon: FiShare2, path: '/dashboard/share' },
  { name: 'Activity History', icon: FiActivity, path: '/dashboard/activity' },
  { name: 'Emergency Card', icon: FiHeart, path: '/dashboard/emergency' },
  { name: 'Profile', icon: FiUser, path: '/dashboard/profile' },
  { name: 'Settings', icon: FiSettings, path: '/dashboard/settings' },
];

const Sidebar = () => {
  const location = useLocation();

  return (
    <aside className="w-64 h-screen bg-white border-r border-gray-200 hidden md:flex flex-col sticky top-0">
      <div className="p-6">
        <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
          <span className="w-8 h-8 rounded-lg bg-gradient-healthcare flex items-center justify-center text-white text-xl">
            M
          </span>
          MediVault
        </h1>
      </div>
      
      <nav className="flex-1 px-4 space-y-1 overflow-y-auto">
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path;
          const Icon = item.icon;
          return (
            <Link
              key={item.name}
              to={item.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${
                isActive 
                  ? 'bg-blue-50 text-primary font-medium' 
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
              }`}
            >
              <Icon className={`text-xl ${isActive ? 'text-primary' : 'text-gray-400'}`} />
              {item.name}
            </Link>
          );
        })}
      </nav>
      
      <div className="p-4 border-t border-gray-100">
        <div className="bg-teal-50 rounded-xl p-4 flex flex-col items-center text-center">
          <div className="w-10 h-10 rounded-full bg-teal-100 flex items-center justify-center text-teal-600 mb-2">
            <FiShare2 />
          </div>
          <h3 className="text-sm font-semibold text-gray-800">Need to share?</h3>
          <p className="text-xs text-gray-500 mt-1 mb-3">Generate a secure QR code for your doctor.</p>
          <button className="w-full py-2 bg-teal-600 text-white rounded-lg text-sm font-medium hover:bg-teal-700 transition-colors">
            Create Link
          </button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
