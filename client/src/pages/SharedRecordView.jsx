import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { FiCheckCircle } from 'react-icons/fi';

import PatientCard from '../components/shared-view/PatientCard';
import ShareSummary from '../components/shared-view/ShareSummary';
import RecordTabs from '../components/shared-view/RecordTabs';
import ReadOnlyRecordCard from '../components/shared-view/ReadOnlyRecordCard';
import DocumentViewer from '../components/shared-view/DocumentViewer';
import MedicalSummary from '../components/shared-view/MedicalSummary';
import ExtractedInfo from '../components/shared-view/ExtractedInfo';
import Timeline from '../components/shared-view/Timeline';
import ShareInfoCard from '../components/shared-view/ShareInfoCard';
import VerificationCard from '../components/shared-view/VerificationCard';
import BottomActionBar from '../components/shared-view/BottomActionBar';
import { ExpiredState, InvalidState } from '../components/shared-view/LinkStates';

const mockSharedRecords = [
  { id: 1, title: 'Prescription for Fever', hospital: 'Apollo Hospital', doctor: 'Dr. Sarah Smith', category: 'Prescription', date: '20 Jul 2026' },
  { id: 2, title: 'Complete Blood Count', hospital: 'Aster Labs', doctor: '', category: 'Lab Reports', date: '18 Jul 2026' },
  { id: 3, title: 'MRI Brain Scan', hospital: 'City Scan Center', doctor: '', category: 'Radiology', date: '15 Jul 2026' },
  { id: 4, title: 'Inpatient Bill', hospital: 'Apollo Hospital', doctor: '', category: 'Hospital Bills', date: '10 Jul 2026' },
];

const SharedRecordView = () => {
  const { shareId } = useParams();
  const [activeTab, setActiveTab] = useState('All Records');
  const [viewingRecord, setViewingRecord] = useState(null);
  
  // For demonstration, we can simulate state based on the shareId
  // 'active', 'expired', 'invalid'
  const linkState = shareId === 'expired' ? 'expired' : shareId === 'invalid' ? 'invalid' : 'active';

  if (linkState === 'expired') return <ExpiredState />;
  if (linkState === 'invalid') return <InvalidState />;

  const filteredRecords = activeTab === 'All Records' 
    ? mockSharedRecords 
    : mockSharedRecords.filter(r => r.category === activeTab);

  return (
    <div className="min-h-screen bg-slate-100 pb-24 font-sans">
      
      {/* Top Success Banner */}
      <div className="bg-green-600 text-white w-full py-3 px-4 shadow-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between text-sm font-medium gap-2 text-center sm:text-left">
          <div className="flex items-center justify-center sm:justify-start gap-2">
            <FiCheckCircle className="text-lg shrink-0" />
            <span>Secure Medical Records Shared by Patient. Read-only access.</span>
          </div>
          <span className="bg-green-700/50 px-3 py-1 rounded-md text-xs font-bold whitespace-nowrap">
            Expires in 23h 14m
          </span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Patient Info & Details */}
          <div className="lg:col-span-3 flex flex-col gap-0">
            <PatientCard />
            <MedicalSummary />
            <ExtractedInfo />
          </div>

          {/* Center Column: Records Viewer */}
          <div className="lg:col-span-6 flex flex-col gap-0">
            <ShareSummary />
            
            <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm">
              <h3 className="text-xl font-bold text-slate-800 mb-6">Shared Documents</h3>
              <RecordTabs activeTab={activeTab} setActiveTab={setActiveTab} />
              
              <div className="flex flex-col gap-4">
                {filteredRecords.map(record => (
                  <ReadOnlyRecordCard 
                    key={record.id} 
                    record={record} 
                    onView={setViewingRecord} 
                    allowDownload={true} 
                  />
                ))}
                {filteredRecords.length === 0 && (
                  <div className="text-center py-10 text-slate-500 font-medium bg-slate-50 rounded-2xl border border-slate-100">
                    No documents found in this category.
                  </div>
                )}
              </div>
            </div>
            
            <div className="mt-6">
              <Timeline />
            </div>
          </div>

          {/* Right Column: Security & Verification */}
          <div className="lg:col-span-3 flex flex-col gap-0">
            <div className="sticky top-20">
              <ShareInfoCard />
              <VerificationCard />
            </div>
          </div>

        </div>
      </div>

      {/* Global Actions */}
      <BottomActionBar />

      {/* Document Viewer Modal */}
      {viewingRecord && (
        <DocumentViewer 
          record={viewingRecord} 
          onClose={() => setViewingRecord(null)} 
          allowDownload={true} 
        />
      )}
    </div>
  );
};

export default SharedRecordView;
