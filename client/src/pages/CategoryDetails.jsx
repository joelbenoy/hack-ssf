import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FiArrowLeft, FiHardDrive, FiActivity, FiShare2, FiClock } from 'react-icons/fi';
import CategorySearch from '../components/categories/CategorySearch';
import CategoryFilters from '../components/categories/CategoryFilters';
import QuickActions from '../components/categories/QuickActions';
import ActivityTimeline from '../components/categories/ActivityTimeline';
import EmptyState from '../components/categories/EmptyState';
import StatCard from '../components/dashboard/StatCard';
import RecordCard from '../components/records/RecordCard';

// Dummy data for records
const mockRecords = [
  { id: 1, title: 'Apollo Prescription', provider: 'Apollo Hospital', doctor: 'Dr. Rahul Sharma', date: '20 Jul 2026', type: 'Prescription', size: '2.4 MB', color: 'blue' },
  { id: 2, title: 'Aster Prescription', provider: 'Aster Clinic', doctor: 'Dr. Sarah Jones', date: '15 Jun 2026', type: 'Prescription', size: '1.8 MB', color: 'blue' },
  { id: 3, title: 'City Clinic Prescription', provider: 'City Clinic', doctor: 'Dr. Amit Patel', date: '10 May 2026', type: 'Prescription', size: '1.2 MB', color: 'blue' },
  { id: 4, title: 'Medical Store Prescription', provider: 'Care Pharmacy', doctor: 'Dr. Neha Gupta', date: '01 Apr 2026', type: 'Prescription', size: '0.9 MB', color: 'blue' },
];

const categoryNames = {
  'prescriptions': 'Prescriptions',
  'lab-reports': 'Lab Reports',
  'hospital-bills': 'Hospital Bills',
  'insurance': 'Insurance',
  'vaccination': 'Vaccination Records',
  'pharmacy-bills': 'Pharmacy Bills',
  'discharge-summaries': 'Discharge Summaries',
  'radiology': 'Radiology Reports',
  'ecg': 'ECG & Heart Reports',
  'scan-reports': 'Scan Reports',
  'pathology': 'Pathology Reports',
  'other': 'Other Documents',
};

const CategoryDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const categoryName = categoryNames[id] || 'Category';
  const records = id === 'prescriptions' ? mockRecords : [];

  return (
    <div className="max-w-7xl mx-auto pb-20">
      
      {/* Header with Back Button */}
      <div className="flex items-center gap-4 mb-8">
        <button 
          onClick={() => navigate('/dashboard/categories')}
          className="w-10 h-10 bg-white border border-slate-200 rounded-full flex items-center justify-center text-slate-500 hover:text-blue-600 hover:border-blue-200 hover:bg-blue-50 transition-colors shadow-sm"
        >
          <FiArrowLeft className="text-lg" />
        </button>
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">{categoryName}</h1>
          <p className="text-slate-500">Manage all your {categoryName.toLowerCase()} here.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Records & Search */}
        <div className="lg:col-span-8 xl:col-span-9 flex flex-col gap-8">
          
          <div className="bg-white rounded-3xl p-6 md:p-8 border border-slate-200 shadow-sm">
            
            {/* Search & Filters */}
            <div className="mb-6 space-y-4">
              <CategorySearch placeholder={`Search records inside ${categoryName}...`} />
              <CategoryFilters />
            </div>

            {/* Records Grid */}
            {records.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 mt-8">
                {records.map(record => (
                  <RecordCard 
                    key={record.id} 
                    record={record} 
                    onPreview={() => {}} 
                    onDelete={() => {}} 
                  />
                ))}
              </div>
            ) : (
              <div className="mt-8">
                <EmptyState categoryName={categoryName.toLowerCase()} />
              </div>
            )}
          </div>
          
        </div>

        {/* Right Column: Analytics & Actions */}
        <div className="lg:col-span-4 xl:col-span-3 flex flex-col gap-6">
          {/* Category Analytics */}
          <div className="grid grid-cols-2 lg:grid-cols-1 gap-4">
            <StatCard title="Total Files" count={records.length} icon={FiHardDrive} trend="Updated today" isPositive={true} colorClass="text-blue-600 bg-blue-50" />
            <StatCard title="Storage Used" count="6.3 MB" icon={FiActivity} trend="Very low usage" isPositive={true} colorClass="text-teal-600 bg-teal-50" />
            <StatCard title="Recently Added" count="2" icon={FiClock} trend="This week" isPositive={true} colorClass="text-purple-600 bg-purple-50" />
            <StatCard title="Most Shared" count="1" icon={FiShare2} trend="Apollo Doc" isPositive={true} colorClass="text-emerald-600 bg-emerald-50" />
          </div>

          <QuickActions />
          <ActivityTimeline />
        </div>
      </div>

    </div>
  );
};

export default CategoryDetails;
