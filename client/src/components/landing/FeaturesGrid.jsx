import React from 'react';
import { FiSearch, FiShare2, FiShield, FiFolder, FiZap, FiSmartphone, FiClock, FiHeart } from 'react-icons/fi';

const FeatureCard = ({ icon: Icon, title, description }) => (
  <div className="bg-white rounded-3xl p-8 border border-slate-200 hover:border-blue-500 hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-300 group">
    <div className="w-12 h-12 bg-slate-50 text-slate-600 rounded-2xl flex items-center justify-center text-xl mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300 shadow-sm">
      <Icon />
    </div>
    <h3 className="text-xl font-bold text-slate-900 mb-3">{title}</h3>
    <p className="text-sm font-medium text-slate-500 leading-relaxed">{description}</p>
  </div>
);

const FeaturesGrid = () => {
  return (
    <section className="py-24 bg-slate-50" id="features">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-6">
            Everything you need to <br/> manage your health.
          </h2>
          <p className="text-lg text-slate-500 font-medium">
            MediVault replaces your physical folders, scattered PDFs, and messy photo albums with a single, intelligent platform.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <FeatureCard 
            icon={FiSearch} 
            title="Instant Search" 
            description="Find any document in seconds. Search by doctor, hospital, date, or medication name."
          />
          <FeatureCard 
            icon={FiShare2} 
            title="Secure QR Sharing" 
            description="Generate temporary, read-only QR codes for doctors instead of handing over your phone."
          />
          <FeatureCard 
            icon={FiSmartphone} 
            title="Telegram Uploads" 
            description="Snap a photo of your prescription and send it to our Telegram bot. It's automatically saved."
          />
          <FeatureCard 
            icon={FiShield} 
            title="Total Privacy" 
            description="Your data is End-to-End Encrypted. Only you control who sees your medical history."
          />
          <FeatureCard 
            icon={FiFolder} 
            title="Auto-Categorization" 
            description="AI automatically sorts your uploads into Labs, Prescriptions, Bills, and Scans."
          />
          <FeatureCard 
            icon={FiZap} 
            title="Lightning Fast" 
            description="Built on modern architecture ensuring your dashboard loads instantly on any device."
          />
          <FeatureCard 
            icon={FiClock} 
            title="Expiring Links" 
            description="Share a record with a hospital using a secure link that automatically self-destructs."
          />
          <FeatureCard 
            icon={FiHeart} 
            title="Emergency Card" 
            description="A dedicated digital card with your blood group, allergies, and emergency contacts."
          />
        </div>

      </div>
    </section>
  );
};

export default FeaturesGrid;
