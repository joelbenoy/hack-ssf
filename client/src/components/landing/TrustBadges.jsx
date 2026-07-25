import React from 'react';
import { FiCheckCircle } from 'react-icons/fi';

const TrustBadges = () => {
  const badges = [
    'Secure Storage',
    'Patient Owned',
    'QR Sharing',
    'Privacy First',
    'Fast Search'
  ];

  return (
    <div className="border-y border-slate-200 bg-white py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-sm font-semibold text-slate-400 uppercase tracking-wider mb-6">
          Trusted by patients and healthcare professionals
        </p>
        <div className="flex flex-wrap justify-center gap-6 md:gap-12 opacity-70">
          {badges.map((badge, idx) => (
            <div key={idx} className="flex items-center gap-2 text-slate-600 font-medium">
              <FiCheckCircle className="text-green-500 text-lg" />
              {badge}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TrustBadges;
