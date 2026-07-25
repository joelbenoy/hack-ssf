import React from 'react';

const WhyChoose = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="bg-slate-900 rounded-[3rem] p-10 md:p-20 relative overflow-hidden shadow-2xl">
          {/* Decorative Gradients */}
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-blue-600 rounded-full blur-[100px] opacity-50 pointer-events-none"></div>
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-purple-600 rounded-full blur-[100px] opacity-30 pointer-events-none"></div>

          <div className="relative z-10 grid md:grid-cols-2 gap-12 items-center">
            
            <div>
              <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight mb-6">
                Your health data belongs to you.
              </h2>
              <p className="text-lg text-slate-300 font-medium mb-8">
                Hospitals lock your data in silos. CareQR gives the power back to the patient. By centralizing your records, you ensure that every doctor has the full picture, leading to better diagnoses and fewer repeated tests.
              </p>
              
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <h4 className="text-4xl font-black text-white mb-2">100%</h4>
                  <p className="text-sm font-bold text-slate-400 uppercase tracking-wider">Patient Owned</p>
                </div>
                <div>
                  <h4 className="text-4xl font-black text-blue-400 mb-2">0</h4>
                  <p className="text-sm font-bold text-slate-400 uppercase tracking-wider">Data Sold</p>
                </div>
              </div>
            </div>

            {/* Custom Transparent Image */}
            <div className="flex justify-center md:justify-end">
              <img src="/custom-image.png" alt="Feature Graphic" className="w-full max-w-sm object-contain" />
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

export default WhyChoose;
