import React from 'react';
import { FiCheckCircle } from 'react-icons/fi';

const PrivacyCard = () => {
  const points = [
    'Patient-Owned Records',
    'Secure Cloud Storage',
    'Temporary QR Sharing',
    'Only You Control Access'
  ];

  return (
    <div className="bg-slate-50/50 backdrop-blur-md rounded-2xl p-5 border border-slate-100 shadow-sm mt-8 w-full max-w-sm">
      <h3 className="text-sm font-bold text-slate-800 mb-3 flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-green-500"></span>
        Your Privacy Matters
      </h3>
      <ul className="space-y-2.5">
        {points.map((point, index) => (
          <li key={index} className="flex items-center gap-2.5 text-sm text-slate-600 font-medium">
            <FiCheckCircle className="text-green-500 shrink-0" />
            {point}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default PrivacyCard;
