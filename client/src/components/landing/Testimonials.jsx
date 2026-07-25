import React from 'react';
import { FiStar } from 'react-icons/fi';

const TestimonialCard = ({ quote, author, role, initials, colorClass }) => (
  <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm">
    <div className="flex gap-1 mb-6 text-amber-400">
      <FiStar className="fill-amber-400" />
      <FiStar className="fill-amber-400" />
      <FiStar className="fill-amber-400" />
      <FiStar className="fill-amber-400" />
      <FiStar className="fill-amber-400" />
    </div>
    <p className="text-slate-700 font-medium text-lg leading-relaxed mb-8">"{quote}"</p>
    
    <div className="flex items-center gap-4">
      <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-white shadow-md ${colorClass}`}>
        {initials}
      </div>
      <div>
        <h4 className="font-bold text-slate-900">{author}</h4>
        <p className="text-sm font-medium text-slate-500">{role}</p>
      </div>
    </div>
  </div>
);

const Testimonials = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-6">
            Loved by patients. <br/> Respected by doctors.
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <TestimonialCard 
            quote="I used to carry a huge plastic folder to every consultation. Now, I just show my doctor a QR code. It's completely changed how I manage my chronic illness."
            author="Sarah Jenkins"
            role="Patient"
            initials="SJ"
            colorClass="bg-blue-500"
          />
          <TestimonialCard 
            quote="As a physician, getting a complete, organized medical history from a new patient is rare. MediVault makes my job significantly easier and prevents redundant testing."
            author="Dr. Arvind Patel"
            role="Cardiologist"
            initials="AP"
            colorClass="bg-emerald-500"
          />
          <TestimonialCard 
            quote="The Telegram bot integration is genius. I snap a photo of my pharmacy bill and it's instantly categorized in my vault. Incredible user experience."
            author="Michael Chen"
            role="Patient"
            initials="MC"
            colorClass="bg-purple-500"
          />
        </div>

      </div>
    </section>
  );
};

export default Testimonials;
