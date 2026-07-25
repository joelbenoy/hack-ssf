import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  FiHome, FiFolder, FiGrid, FiSearch, FiShare2, 
  FiActivity, FiHeart, FiUser, FiSettings, FiLogOut
} from 'react-icons/fi';
import { BsQrCode } from 'react-icons/bs';
import { useAuth } from '../../contexts/AuthContext';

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
  const navigate = useNavigate();
  const { logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <aside className="w-64 h-screen bg-white border-r border-gray-200 hidden md:flex flex-col sticky top-0">
      <div className="p-6">
        <Link to="/" className="text-2xl font-bold text-gray-800 flex items-center gap-2 cursor-pointer">
          <span className="w-8 h-8 rounded-lg bg-gradient-to-tr from-blue-600 to-indigo-500 flex items-center justify-center text-white shadow-md">
            <BsQrCode className="text-lg" />
          </span>
          CareQR
        </Link>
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
                  ? 'bg-blue-50 text-blue-600 font-medium' 
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
              }`}
            >
              <Icon className={`text-xl ${isActive ? 'text-blue-600' : 'text-gray-400'}`} />
              {item.name}
            </Link>
          );
        })}
      </nav>
      
      <div className="p-4 border-t border-gray-100 flex flex-col gap-4">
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
        
        <button 
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-2 py-3 px-4 bg-slate-50 text-slate-600 hover:bg-red-50 hover:text-red-600 text-sm font-bold rounded-xl transition-colors"
        >
          <FiLogOut /> Logout
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
