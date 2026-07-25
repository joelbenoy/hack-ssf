import React from 'react';
import { FiGithub, FiTwitter, FiLinkedin, FiMail } from 'react-icons/fi';

const Footer = () => {
  return (
    <footer className="bg-white border-t border-slate-200 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white text-lg font-bold">
                M
              </div>
              <span className="font-bold text-xl text-slate-900 tracking-tight">MediVault</span>
            </div>
            <p className="text-slate-500 text-sm mb-6 leading-relaxed">
              Your patient-owned digital medical record platform. Store, organize, and share your healthcare documents securely.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:text-blue-600 hover:bg-blue-50 transition-colors">
                <FiTwitter />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:text-blue-600 hover:bg-blue-50 transition-colors">
                <FiGithub />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:text-blue-600 hover:bg-blue-50 transition-colors">
                <FiLinkedin />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold text-slate-900 mb-6">Product</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-slate-500 hover:text-blue-600 text-sm">Features</a></li>
              <li><a href="#" className="text-slate-500 hover:text-blue-600 text-sm">Security</a></li>
              <li><a href="#" className="text-slate-500 hover:text-blue-600 text-sm">Telegram Bot</a></li>
              <li><a href="#" className="text-slate-500 hover:text-blue-600 text-sm">Pricing</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold text-slate-900 mb-6">Company</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-slate-500 hover:text-blue-600 text-sm">About Us</a></li>
              <li><a href="#" className="text-slate-500 hover:text-blue-600 text-sm">Careers</a></li>
              <li><a href="#" className="text-slate-500 hover:text-blue-600 text-sm">Blog</a></li>
              <li><a href="#" className="text-slate-500 hover:text-blue-600 text-sm">Contact</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold text-slate-900 mb-6">Legal</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-slate-500 hover:text-blue-600 text-sm">Privacy Policy</a></li>
              <li><a href="#" className="text-slate-500 hover:text-blue-600 text-sm">Terms of Service</a></li>
              <li><a href="#" className="text-slate-500 hover:text-blue-600 text-sm">HIPAA Compliance</a></li>
              <li><a href="#" className="text-slate-500 hover:text-blue-600 text-sm">Cookie Policy</a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-400 text-sm">
            &copy; {new Date().getFullYear()} MediVault Chat. All rights reserved.
          </p>
          <div className="flex items-center gap-2 text-slate-400 text-sm">
            Built for Hackathon 2026
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
