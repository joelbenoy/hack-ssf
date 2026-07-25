import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiUploadCloud, FiFileText, FiDroplet, FiActivity, FiLink } from 'react-icons/fi';
import { BsQrCode } from 'react-icons/bs';
import StatCard from '../components/dashboard/StatCard';
import RecordCard from '../components/records/RecordCard';
import SearchBar from '../components/records/SearchBar';
import CategoryFilter from '../components/records/CategoryFilter';
import DateFilter from '../components/records/DateFilter';
import ViewToggle from '../components/records/ViewToggle';
import RecordPreviewDrawer from '../components/records/RecordPreviewDrawer';
import DeleteModal from '../components/records/DeleteModal';
import EmptyState from '../components/records/EmptyState';
import FloatingUpload from '../components/dashboard/FloatingUpload';

// Dummy Data
const dummyRecords = [
  { id: 1, name: 'Dr. Rahul Sharma', provider: 'Apollo Hospital', date: '20 Jul 2026', category: 'Prescription', summary: 'Antibiotics and painkillers prescribed for 5 days.', isShared: true },
  { id: 2, name: 'CBC Report', provider: 'Aster Labs', date: '18 Jul 2026', category: 'Lab Report', summary: 'Complete Blood Count shows normal hemoglobin levels.', isShared: false },
  { id: 3, name: 'Brain MRI', provider: 'City Scan Center', date: '15 Jul 2026', category: 'Scan', summary: 'No acute intracranial pathology detected.', isShared: true },
  { id: 4, name: '₹840', provider: 'Apollo Pharmacy', date: '12 Jul 2026', category: 'Pharmacy Bill', summary: 'Payment receipt for prescribed medicines.', isShared: false },
  { id: 5, name: 'Policy Copy', provider: 'Star Health', date: '10 Jul 2026', category: 'Insurance', summary: 'Comprehensive family health insurance policy document.', isShared: false },
  { id: 6, name: 'Consultation Fee', provider: 'Apollo Hospital', date: '05 Jul 2026', category: 'Hospital Bill', summary: 'Outpatient consultation fee receipt.', isShared: false },
  { id: 7, name: 'Covid-19 Booster', provider: 'Health Clinic', date: '01 Jun 2026', category: 'Vaccination', summary: 'Certificate for 3rd booster dose.', isShared: true },
  { id: 8, name: 'Discharge Summary', provider: 'City Hospital', date: '15 May 2026', category: 'Discharge Summary', summary: 'Patient discharged after successful appendectomy.', isShared: false },
];

const MyRecords = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeDate, setActiveDate] = useState('Any Time');
  const [viewMode, setViewMode] = useState('grid');
  
  const [previewRecord, setPreviewRecord] = useState(null);
  const [deleteRecord, setDeleteRecord] = useState(null);

  // Filter dummy data
  const filteredRecords = dummyRecords.filter(record => {
    const matchesSearch = record.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          record.provider.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          record.summary.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === 'All' || record.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="max-w-7xl mx-auto pb-20">
      
      {/* Top Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight mb-2">My Medical Records</h1>
          <p className="text-slate-500 max-w-xl">Manage, organize, search and securely share all your healthcare documents.</p>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={() => navigate('/dashboard/upload')}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-medium px-5 py-2.5 rounded-xl shadow-lg shadow-blue-500/20 hover:shadow-blue-500/40 hover:-translate-y-0.5 transition-all"
          >
            <FiUploadCloud /> <span className="hidden sm:inline">Upload Record</span>
          </button>
          <button className="flex items-center gap-2 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-medium px-5 py-2.5 rounded-xl shadow-sm transition-all">
            <BsQrCode /> <span className="hidden sm:inline">Generate QR</span>
          </button>
        </div>
      </div>

      {/* Statistics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard title="Total Records" count="48" icon={FiFileText} trend="+4 this month" isPositive={true} colorClass="text-blue-600 bg-blue-100" />
        <StatCard title="Prescriptions" count="12" icon={FiDroplet} trend="Stable" isPositive={true} colorClass="text-teal-600 bg-teal-100" />
        <StatCard title="Lab Reports" count="8" icon={FiActivity} trend="+1 this week" isPositive={true} colorClass="text-purple-600 bg-purple-100" />
        <StatCard title="Shared Records" count="3" icon={FiLink} trend="-1 active link" isPositive={false} colorClass="text-green-600 bg-green-100" />
      </div>

      {/* Filters & Search */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm mb-8 space-y-6">
        <div className="flex flex-col lg:flex-row gap-6 justify-between items-start lg:items-center">
          <SearchBar value={searchQuery} onChange={setSearchQuery} />
          <div className="flex items-center gap-4 w-full lg:w-auto justify-between lg:justify-end">
            <DateFilter activeDate={activeDate} onDateChange={setActiveDate} />
            <ViewToggle view={viewMode} onViewChange={setViewMode} />
          </div>
        </div>
        <CategoryFilter activeCategory={activeCategory} onCategoryChange={setActiveCategory} />
      </div>

      {/* Records Grid/List */}
      {filteredRecords.length > 0 ? (
        <div className={viewMode === 'grid' 
          ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6" 
          : "flex flex-col gap-4"
        }>
          {filteredRecords.map((record) => (
            <RecordCard 
              key={record.id} 
              record={record} 
              onPreview={setPreviewRecord} 
              onDelete={setDeleteRecord} 
            />
          ))}
        </div>
      ) : (
        <EmptyState onUpload={() => {}} />
      )}

      {/* Drawers & Modals */}
      <RecordPreviewDrawer 
        record={previewRecord} 
        isOpen={!!previewRecord} 
        onClose={() => setPreviewRecord(null)} 
      />
      
      <DeleteModal 
        isOpen={!!deleteRecord} 
        recordName={deleteRecord?.name} 
        onClose={() => setDeleteRecord(null)}
        onConfirm={() => setDeleteRecord(null)}
      />

      <FloatingUpload />
    </div>
  );
};

export default MyRecords;
