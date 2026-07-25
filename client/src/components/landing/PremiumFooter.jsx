import React from 'react';
import { BsHeartPulseFill } from 'react-icons/bs';
import { FiTwitter, FiGithub, FiLinkedin } from 'react-icons/fi';

const FooterLink = ({ href, children }) => (
  <li>
    <a href={href} className="text-sm font-medium text-slate-400 hover:text-white transition-colors">
      {children}
    </a>
  </li>
);

const PremiumFooter = () => {
  return (
    <footer className="bg-slate-950 pt-20 pb-10 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-12 mb-16">
          
          <div className="col-span-2 lg:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-blue-600 rounded-xl flex items-center justify-center text-white shadow-md">
                <BsHeartPulseFill className="text-lg" />
              </div>
              <span className="text-xl font-extrabold tracking-tight text-white">MediVault<span className="text-blue-500">.</span></span>
            </div>
            <p className="text-slate-400 font-medium text-sm max-w-sm mb-6 leading-relaxed">
              The patient-owned digital medical record platform. Secure, encrypted, and designed to put you back in control of your health data.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-blue-600 hover:text-white transition-all"><FiTwitter /></a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-slate-700 hover:text-white transition-all"><FiGithub /></a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-blue-700 hover:text-white transition-all"><FiLinkedin /></a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 tracking-wide">Product</h4>
            <ul className="space-y-4">
              <FooterLink href="#">Features</FooterLink>
              <FooterLink href="#">Security</FooterLink>
              <FooterLink href="#">Telegram Bot</FooterLink>
              <FooterLink href="#">Pricing</FooterLink>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 tracking-wide">Resources</h4>
            <ul className="space-y-4">
              <FooterLink href="#">Help Center</FooterLink>
              <FooterLink href="#">API Documentation</FooterLink>
              <FooterLink href="#">Blog</FooterLink>
              <FooterLink href="#">Community</FooterLink>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 tracking-wide">Company</h4>
            <ul className="space-y-4">
              <FooterLink href="#">About Us</FooterLink>
              <FooterLink href="#">Careers</FooterLink>
              <FooterLink href="#">Privacy Policy</FooterLink>
              <FooterLink href="#">Terms of Service</FooterLink>
            </ul>
          </div>

        </div>

        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-sm font-medium">
            © {new Date().getFullYear()} MediVault Inc. Built for the Hackathon.
          </p>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
            <span className="text-slate-400 text-sm font-medium">All systems operational</span>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default PremiumFooter;
