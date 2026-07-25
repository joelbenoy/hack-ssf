import React from 'react';
import { FiPhone, FiMail, FiUsers } from 'react-icons/fi';

const ContactItem = ({ type, name, relation, phone, email, colorClass }) => (
  <div className={`p-4 rounded-2xl border ${colorClass} bg-white/50 relative overflow-hidden`}>
    <div className={`absolute top-0 left-0 w-1 h-full ${colorClass.replace('border-', 'bg-').replace('100', '500').replace('200', '500')}`}></div>
    
    <div className="flex justify-between items-start mb-3">
      <div>
        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-0.5 block">{type} Contact</span>
        <h4 className="text-sm font-bold text-slate-800">{name}</h4>
        <p className="text-xs font-semibold text-slate-400">{relation}</p>
      </div>
      <button className="text-xs font-bold text-blue-600 hover:text-blue-700 bg-blue-50 px-3 py-1 rounded-lg">Edit</button>
    </div>
    
    <div className="space-y-1.5">
      <div className="flex items-center gap-2 text-sm text-slate-600 font-medium bg-white px-3 py-2 rounded-xl border border-slate-100">
        <FiPhone className="text-slate-400 shrink-0" />
        {phone}
      </div>
      {email && (
        <div className="flex items-center gap-2 text-sm text-slate-600 font-medium bg-white px-3 py-2 rounded-xl border border-slate-100">
          <FiMail className="text-slate-400 shrink-0" />
          {email}
        </div>
      )}
    </div>
  </div>
);

const EmergencyContactCard = () => {
  return (
    <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm mb-6">
      <div className="flex items-center gap-2 mb-6">
        <FiUsers className="text-slate-400 text-xl" />
        <h3 className="text-xl font-bold text-slate-800">Emergency Contacts</h3>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <ContactItem 
          type="Primary"
          name="Jane Doe"
          relation="Spouse"
          phone="+1 (555) 987-6543"
          email="jane.doe@example.com"
          colorClass="border-blue-200"
        />
        <ContactItem 
          type="Secondary"
          name="Robert Smith"
          relation="Brother"
          phone="+1 (555) 345-6789"
          colorClass="border-slate-200"
        />
      </div>
    </div>
  );
};

export default EmergencyContactCard;
