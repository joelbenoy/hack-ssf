import React, { useState } from 'react';
import { FiPlus, FiMinus } from 'react-icons/fi';

const FAQItem = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-slate-200">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-between w-full py-6 text-left"
      >
        <span className="text-lg font-bold text-slate-800">{question}</span>
        <span className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${isOpen ? 'bg-blue-100 text-blue-600' : 'bg-slate-100 text-slate-400'}`}>
          {isOpen ? <FiMinus /> : <FiPlus />}
        </span>
      </button>
      
      {/* 
        For a true animation in a production app, we'd use Framer Motion or Headless UI.
        Here we'll use a simple conditional render with a slight CSS fade.
      */}
      {isOpen && (
        <div className="pb-6 animate-in fade-in duration-300">
          <p className="text-slate-500 font-medium leading-relaxed">{answer}</p>
        </div>
      )}
    </div>
  );
};

const FAQAccordion = () => {
  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-4xl mx-auto px-6">
        
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-6">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="bg-white rounded-[2rem] p-8 md:p-12 border border-slate-200 shadow-sm">
          <FAQItem 
            question="Is my medical data secure?"
            answer="Absolutely. MediVault uses client-side encryption. This means your files are encrypted on your device before they are uploaded to our servers. We do not have the encryption keys and cannot read your data."
          />
          <FAQItem 
            question="How do doctors view my records?"
            answer="You can generate a temporary QR code or a secure link from your dashboard. When the doctor scans it, they get access to a read-only portal for the specific documents you authorized. You can set this link to expire automatically after 24 hours."
          />
          <FAQItem 
            question="Can I upload older paper records?"
            answer="Yes! You can either use our web app to upload scanned PDFs, or simply take photos of your physical records and send them to our verified Telegram Bot, which will automatically upload them to your vault."
          />
          <FAQItem 
            question="What happens if I lose my phone?"
            answer="Your data is tied to your Google Account (or primary authentication method), not your physical device. You can simply log in from a new device to access your vault, and you can remotely log out any lost devices from the Settings page."
          />
        </div>

      </div>
    </section>
  );
};

export default FAQAccordion;
