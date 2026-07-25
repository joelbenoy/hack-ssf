import React, { useState } from 'react';
import { FiLink, FiShare2, FiFileText } from 'react-icons/fi';
import { BsQrCode } from 'react-icons/bs';
import RecordSelector from '../components/share/RecordSelector';
import RecipientSelector from '../components/share/RecipientSelector';
import PermissionCard from '../components/share/PermissionCard';
import ExpirySelector from '../components/share/ExpirySelector';
import SharePreview from '../components/share/SharePreview';
import ActiveShareCard from '../components/share/ActiveShareCard';
import ActivityTimeline from '../components/share/ActivityTimeline';
import QuickTemplates from '../components/share/QuickTemplates';
import SecurityInfo from '../components/share/SecurityInfo';
import StatCard from '../components/dashboard/StatCard';

const ShareCenter = () => {
  // State for the create share flow
  const [selectedRecords, setSelectedRecords] = useState([1]);
  const [recipient, setRecipient] = useState('doctor');
  const [shareMethod, setShareMethod] = useState('Secure Link');
  const [expiry, setExpiry] = useState('24 Hours');
  const [permissions, setPermissions] = useState({
    readOnly: true,
    download: false,
    hidePersonal: false,
    multipleViews: true,
    password: false,
  });

  const toggleRecord = (id) => {
    setSelectedRecords(prev => 
      prev.includes(id) ? prev.filter(r => r !== id) : [...prev, id]
    );
  };

  const togglePermission = (id) => {
    setPermissions(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="max-w-7xl mx-auto pb-20">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight mb-2">Share Center</h1>
          <p className="text-slate-500 max-w-2xl">Securely share your medical records with complete privacy and control.</p>
        </div>
        <div className="flex gap-3">
          <button className="px-5 py-2.5 bg-white border border-slate-200 text-slate-700 font-bold rounded-xl hover:bg-slate-50 shadow-sm transition-all">
            Manage Access
          </button>
          <button 
            className="px-5 py-2.5 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 shadow-lg shadow-blue-500/20 hover:-translate-y-0.5 transition-all"
          >
            Create New Share
          </button>
        </div>
      </div>

      {/* Overview Statistics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        <StatCard title="Active Shares" count="2" icon={FiLink} trend="Live links" isPositive={true} colorClass="text-blue-600 bg-blue-50" />
        <StatCard title="Expired Links" count="8" icon={FiShare2} trend="Access revoked" isPositive={true} colorClass="text-red-600 bg-red-50" />
        <StatCard title="QR Shares" count="4" icon={BsQrCode} trend="Printed/Scanned" isPositive={true} colorClass="text-teal-600 bg-teal-50" />
        <StatCard title="Docs Shared" count="15" icon={FiFileText} trend="Total records" isPositive={true} colorClass="text-purple-600 bg-purple-50" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
        {/* Left Column: Create Flow */}
        <div className="lg:col-span-8 flex flex-col gap-8">
          
          {/* Create New Share Container */}
          <div className="bg-white rounded-3xl border border-slate-200 p-6 md:p-8 shadow-sm">
            <h2 className="text-2xl font-bold text-slate-800 mb-8">Create New Share</h2>
            
            {/* Step 1 */}
            <div className="mb-10">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 font-bold flex items-center justify-center">1</div>
                <h3 className="text-lg font-bold text-slate-800">Select Medical Records</h3>
              </div>
              <RecordSelector selectedRecords={selectedRecords} toggleRecord={toggleRecord} />
            </div>

            {/* Step 2 */}
            <div className="mb-10">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 font-bold flex items-center justify-center">2</div>
                <h3 className="text-lg font-bold text-slate-800">Choose Recipient</h3>
              </div>
              <RecipientSelector selectedRecipient={recipient} setRecipient={setRecipient} />
            </div>

            {/* Step 3 */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 font-bold flex items-center justify-center">3</div>
                <h3 className="text-lg font-bold text-slate-800">Sharing Method</h3>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {['Secure Link', 'QR Code', 'Email'].map(method => (
                  <button
                    key={method}
                    onClick={() => setShareMethod(method)}
                    className={`p-4 rounded-2xl border font-bold text-sm transition-all duration-300 ${
                      shareMethod === method 
                        ? 'bg-blue-600 border-blue-600 text-white shadow-md shadow-blue-500/20' 
                        : 'bg-white border-slate-200 text-slate-600 hover:border-blue-300 hover:bg-slate-50'
                    }`}
                  >
                    {method}
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* Active Shares Section */}
          <ActiveShareCard />
          
        </div>

        {/* Right Column: Preview & Settings */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          <div className="sticky top-6 flex flex-col gap-6">
            <SharePreview 
              selectedRecords={selectedRecords} 
              recipient={recipient} 
              method={shareMethod} 
              expiry={expiry} 
              permissions={permissions} 
            />
            <PermissionCard settings={permissions} toggleSetting={togglePermission} />
            <ExpirySelector selectedExpiry={expiry} setExpiry={setExpiry} />
            <QuickTemplates />
            <SecurityInfo />
            <ActivityTimeline />
          </div>
        </div>
      </div>

    </div>
  );
};

export default ShareCenter;
