import React, { useState, useEffect } from 'react';
import { FiMenu, FiX, FiUser } from 'react-icons/fi';
import { BsQrCode } from 'react-icons/bs';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const { isAuthenticated, logout, user } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-white/80 backdrop-blur-md border-b border-slate-200/50 py-3 shadow-sm' : 'bg-transparent py-5'
    }`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        
        {/* Logo */}
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/')}>
          <div className="w-8 h-8 bg-gradient-to-tr from-blue-600 to-indigo-500 rounded-xl flex items-center justify-center text-white shadow-md">
            <BsQrCode className="text-lg" />
          </div>
          <span className="text-xl font-extrabold tracking-tight text-slate-900">CareQR<span className="text-blue-600">.</span></span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          <a href="#features" className="text-sm font-bold text-slate-600 hover:text-blue-600 transition-colors">Features</a>
          <a href="#how-it-works" className="text-sm font-bold text-slate-600 hover:text-blue-600 transition-colors">How it Works</a>
          <a href="#security" className="text-sm font-bold text-slate-600 hover:text-blue-600 transition-colors">Security</a>
        </div>

        {/* CTA Buttons */}
        <div className="hidden md:flex items-center gap-4">
          {isAuthenticated ? (
            <>
              <Link to="/dashboard" className="text-sm font-bold text-slate-700 hover:text-blue-600 transition-colors">
                Dashboard
              </Link>
              <Link to="/dashboard/profile" className="w-10 h-10 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center border border-blue-100 hover:bg-blue-100 transition-colors">
                <FiUser />
              </Link>
              <button onClick={handleLogout} className="px-5 py-2.5 bg-slate-900 text-white text-sm font-bold rounded-full hover:bg-slate-800 shadow-md hover:shadow-lg transition-all hover:-translate-y-0.5">
                Logout
              </button>
            </>
          ) : (
            <>
              <button onClick={() => navigate('/login')} className="text-sm font-bold text-slate-700 hover:text-slate-900 transition-colors">Log In</button>
              <button onClick={() => navigate('/register')} className="px-5 py-2.5 bg-slate-900 text-white text-sm font-bold rounded-full hover:bg-blue-600 shadow-md hover:shadow-lg transition-all hover:-translate-y-0.5">
                Get Started
              </button>
            </>
          )}
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-slate-700 text-2xl" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <FiX /> : <FiMenu />}
        </button>

      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="absolute top-full left-0 right-0 bg-white border-b border-slate-200 shadow-lg p-6 flex flex-col gap-4 animate-in slide-in-from-top-2 md:hidden">
          <a href="#features" onClick={() => setMobileMenuOpen(false)} className="text-lg font-bold text-slate-700">Features</a>
          <a href="#how-it-works" onClick={() => setMobileMenuOpen(false)} className="text-lg font-bold text-slate-700">How it Works</a>
          <a href="#security" onClick={() => setMobileMenuOpen(false)} className="text-lg font-bold text-slate-700">Security</a>
          <hr className="border-slate-100 my-2" />
          {isAuthenticated ? (
            <>
              <button onClick={() => { setMobileMenuOpen(false); navigate('/dashboard'); }} className="w-full py-3 bg-blue-50 text-blue-700 font-bold rounded-xl border border-blue-100">Dashboard</button>
              <button onClick={() => { setMobileMenuOpen(false); handleLogout(); }} className="w-full py-3 bg-slate-100 text-slate-800 font-bold rounded-xl">Logout</button>
            </>
          ) : (
            <>
              <button onClick={() => { setMobileMenuOpen(false); navigate('/login'); }} className="w-full py-3 bg-slate-100 text-slate-800 font-bold rounded-xl">Log In</button>
              <button onClick={() => { setMobileMenuOpen(false); navigate('/register'); }} className="w-full py-3 bg-blue-600 text-white font-bold rounded-xl shadow-md">Get Started</button>
            </>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
