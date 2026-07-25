import React from 'react';
import { FiHeart, FiPhone } from 'react-icons/fi';
import { BsQrCode } from 'react-icons/bs';

const EmergencyCardHighlight = () => {
  return (
    <section className="py-24 bg-slate-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Visual Representation of Emergency Card */}
          <div className="relative flex justify-center">
            
            {/* Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-red-500 rounded-full blur-[100px] opacity-20"></div>

            {/* Mock Card */}
            <div className="w-full max-w-sm bg-white rounded-[2rem] border border-slate-200 shadow-2xl overflow-hidden relative z-10 rotate-3 hover:rotate-0 transition-transform duration-500">
              <div className="bg-red-600 p-6 text-white text-center">
                <FiHeart className="text-3xl mx-auto mb-2" />
                <h3 className="font-black text-xl uppercase tracking-widest">Medical ID</h3>
              </div>
              <div className="p-6">
                <div className="mb-4 text-center">
                  <h4 className="text-2xl font-bold text-slate-800">Muhammed Hisham</h4>
                  <p className="text-sm font-bold text-red-500">O+ Blood Group</p>
                </div>
                
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 mb-4">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Known Allergies</p>
                  <p className="text-sm font-bold text-slate-700">Penicillin, Peanuts</p>
                </div>

                <div className="flex items-center gap-4 p-4 bg-slate-50 border border-slate-100 rounded-2xl mb-6">
                  <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm">
                    <BsQrCode className="text-xl text-slate-800" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-0.5">Scan For Full Records</p>
                    <p className="text-xs font-bold text-slate-800">Emergency Access</p>
                  </div>
                </div>

                <button className="w-full py-3 bg-red-50 text-red-600 font-bold rounded-xl flex items-center justify-center gap-2">
                  <FiPhone /> Call Emergency Contact
                </button>
              </div>
            </div>

          </div>

          {/* Text Content */}
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-50 text-red-600 border border-red-100 text-xs font-bold mb-6">
              Crucial Feature
            </div>
            <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-6">
              Your lifeline when <br/> seconds matter.
            </h2>
            <p className="text-lg text-slate-500 font-medium mb-8">
              The Emergency Medical ID card provides first responders with critical information—like your blood group, allergies, and emergency contacts—even if your phone is locked.
            </p>
            
            <p className="text-slate-600 font-medium">
              It can be accessed via a dedicated lock-screen widget or printed as a physical wallet card. A quick scan of the QR code grants paramedics read-only access to your life-saving medical history.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default EmergencyCardHighlight;
