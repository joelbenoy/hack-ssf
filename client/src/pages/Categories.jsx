import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FiFolder, FiFileText, FiActivity, FiArchive, FiShield, FiDroplet, FiHeart, FiImage, FiThermometer, FiUploadCloud, FiSearch } from 'react-icons/fi';
import StatCard from '../components/dashboard/StatCard';
import CategoryCard from '../components/categories/CategoryCard';

const categoriesList = [
  { id: 'prescriptions', name: 'Prescriptions', icon: FiFileText, count: 12, description: 'Doctor prescriptions and medicine slips.', lastUpdated: 'Today', colorClass: 'text-blue-600', bgClass: 'bg-blue-50' },
  { id: 'lab-reports', name: 'Lab Reports', icon: FiActivity, count: 8, description: 'Blood tests, pathology, and fluid analysis.', lastUpdated: 'Yesterday', colorClass: 'text-teal-600', bgClass: 'bg-teal-50' },
  { id: 'hospital-bills', name: 'Hospital Bills', icon: FiArchive, count: 5, description: 'Inpatient and outpatient billing receipts.', lastUpdated: '3 days ago', colorClass: 'text-indigo-600', bgClass: 'bg-indigo-50' },
  { id: 'insurance', name: 'Insurance', icon: FiShield, count: 3, description: 'Policies, claims, and TPA documents.', lastUpdated: '1 week ago', colorClass: 'text-emerald-600', bgClass: 'bg-emerald-50' },
  { id: 'vaccination', name: 'Vaccination Records', icon: FiDroplet, count: 4, description: 'Immunization and booster certificates.', lastUpdated: '2 months ago', colorClass: 'text-purple-600', bgClass: 'bg-purple-50' },
  { id: 'pharmacy-bills', name: 'Pharmacy Bills', icon: FiArchive, count: 15, description: 'Medicine purchase receipts.', lastUpdated: 'Today', colorClass: 'text-rose-600', bgClass: 'bg-rose-50' },
  { id: 'discharge-summaries', name: 'Discharge Summaries', icon: FiFileText, count: 2, description: 'Post-hospitalization reports.', lastUpdated: '6 months ago', colorClass: 'text-amber-600', bgClass: 'bg-amber-50' },
  { id: 'radiology', name: 'Radiology Reports', icon: FiImage, count: 3, description: 'X-Rays, Ultrasound, and basic scans.', lastUpdated: '1 year ago', colorClass: 'text-cyan-600', bgClass: 'bg-cyan-50' },
  { id: 'ecg', name: 'ECG & Heart Reports', icon: FiHeart, count: 1, description: 'Cardiology tests and monitoring.', lastUpdated: '2 years ago', colorClass: 'text-red-600', bgClass: 'bg-red-50' },
  { id: 'scan-reports', name: 'Scan Reports', icon: FiThermometer, count: 2, description: 'MRI, CT, and PET scans.', lastUpdated: '1 month ago', colorClass: 'text-orange-600', bgClass: 'bg-orange-50' },
  { id: 'pathology', name: 'Pathology Reports', icon: FiActivity, count: 4, description: 'Biopsy and tissue analysis.', lastUpdated: '3 months ago', colorClass: 'text-lime-600', bgClass: 'bg-lime-50' },
  { id: 'other', name: 'Other Documents', icon: FiFolder, count: 6, description: 'Miscellaneous medical files.', lastUpdated: '1 week ago', colorClass: 'text-slate-600', bgClass: 'bg-slate-100' },
];

const Categories = () => {
  const navigate = useNavigate();

  return (
    <div className="max-w-7xl mx-auto pb-20">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight mb-2">Medical Categories</h1>
          <p className="text-slate-500 max-w-xl">Browse and organize all your healthcare records by category.</p>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={() => navigate('/dashboard/search')}
            className="flex items-center justify-center gap-2 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-medium px-5 py-2.5 rounded-xl shadow-sm transition-all"
          >
            <FiSearch /> <span className="hidden sm:inline">Search Categories</span>
          </button>
          <button 
            onClick={() => navigate('/dashboard/upload')}
            className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-medium px-5 py-2.5 rounded-xl shadow-lg shadow-blue-500/20 hover:-translate-y-0.5 transition-all"
          >
            <FiUploadCloud /> <span className="hidden sm:inline">Upload Record</span>
          </button>
        </div>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        <StatCard title="Total Categories" count="12" icon={FiFolder} trend="All organized" isPositive={true} colorClass="text-blue-600 bg-blue-100" />
        <StatCard title="Total Records" count="65" icon={FiFileText} trend="+5 this month" isPositive={true} colorClass="text-teal-600 bg-teal-100" />
        <StatCard title="Recently Updated" count="3" icon={FiActivity} trend="Active today" isPositive={true} colorClass="text-purple-600 bg-purple-100" />
        <StatCard title="Shared Records" count="8" icon={FiShield} trend="Securely shared" isPositive={true} colorClass="text-green-600 bg-green-100" />
      </div>

      {/* Category Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {categoriesList.map(category => (
          <CategoryCard key={category.id} category={category} />
        ))}
      </div>
      
    </div>
  );
};

export default Categories;
