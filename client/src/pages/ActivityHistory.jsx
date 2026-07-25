import React, { useState, useMemo } from 'react';
import { FiDownload, FiFilter } from 'react-icons/fi';
import ActivityStats from '../components/activity/ActivityStats';
import SearchBar from '../components/activity/SearchBar';
import FilterChips from '../components/activity/FilterChips';
import DateFilter from '../components/activity/DateFilter';
import ActivityTimeline from '../components/activity/ActivityTimeline';
import ActivityDrawer from '../components/activity/ActivityDrawer';
import HighlightsCard from '../components/activity/HighlightsCard';
import AnalyticsSection from '../components/activity/AnalyticsSection';
import QuickActions from '../components/activity/QuickActions';
import EmptyState from '../components/activity/EmptyState';

const mockActivities = [
  { 
    id: 1, type: 'Uploaded', document: 'Prescription_Apollo.pdf', date: 'Today', time: '10:42 AM', 
    description: 'Uploaded a new prescription from Apollo Hospital.', category: 'Prescription', status: 'Completed' 
  },
  { 
    id: 2, type: 'Shared', document: 'Blood Test Report', date: 'Today', time: '9:20 AM', 
    description: 'Shared with Apollo Hospital.', category: 'Lab Reports', status: 'Completed' 
  },
  { 
    id: 3, type: 'Downloaded', document: 'Insurance Policy', date: 'Yesterday', time: '4:15 PM', 
    description: 'Downloaded the document to local device.', category: 'Insurance', status: 'Completed' 
  },
  { 
    id: 4, type: 'Viewed', document: 'MRI Brain Scan', date: 'Yesterday', time: '2:45 PM', 
    description: 'Viewed the high-resolution MRI scan.', category: 'Radiology', status: 'Completed' 
  },
  { 
    id: 5, type: 'QR Generated', document: 'Prescription', date: 'Yesterday', time: '11:30 AM', 
    description: 'Generated a QR code for quick sharing at the pharmacy.', category: 'Prescription', status: 'Completed' 
  },
  { 
    id: 6, type: 'Deleted', document: 'Old Pharmacy Bill', date: '2 Days Ago', time: '8:15 AM', 
    description: 'Permanently deleted from the vault.', category: 'Hospital Bills', status: 'Completed' 
  },
];

const ActivityHistory = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('All Activity');
  const [selectedActivity, setSelectedActivity] = useState(null);

  const filteredActivities = useMemo(() => {
    return mockActivities.filter(activity => {
      const matchesSearch = activity.document.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            activity.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            activity.type.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesFilter = activeFilter === 'All Activity' || activity.type === activeFilter;
      
      return matchesSearch && matchesFilter;
    });
  }, [searchQuery, activeFilter]);

  return (
    <div className="max-w-7xl mx-auto pb-20">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight mb-2">Activity History</h1>
          <p className="text-slate-500 max-w-2xl">Track every action performed in your medical vault.</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-5 py-2.5 bg-white border border-slate-200 text-slate-700 font-bold rounded-xl hover:bg-slate-50 shadow-sm transition-all">
            <FiFilter /> Filter Activity
          </button>
          <button className="flex items-center gap-2 px-5 py-2.5 bg-slate-900 text-white font-bold rounded-xl hover:bg-slate-800 shadow-md transition-all hover:-translate-y-0.5">
            <FiDownload /> Export History
          </button>
        </div>
      </div>

      <ActivityStats />
      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
        {/* Left Column: Search, Filters, and Timeline */}
        <div className="lg:col-span-8 flex flex-col">
          
          <SearchBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
          <FilterChips activeFilter={activeFilter} setActiveFilter={setActiveFilter} />
          
          <div className="bg-white rounded-3xl border border-slate-200 p-6 md:p-8 shadow-sm mt-2">
            <DateFilter />
            
            {filteredActivities.length > 0 ? (
              <ActivityTimeline 
                activities={filteredActivities} 
                onActivityClick={setSelectedActivity} 
              />
            ) : (
              <EmptyState isSearch={searchQuery !== '' || activeFilter !== 'All Activity'} />
            )}
          </div>
          
        </div>

        {/* Right Column: Highlights & Analytics */}
        <div className="lg:col-span-4 flex flex-col">
          <div className="sticky top-6 flex flex-col gap-6">
            <HighlightsCard />
            <AnalyticsSection />
            <QuickActions />
          </div>
        </div>
      </div>

      <ActivityDrawer 
        activity={selectedActivity} 
        isOpen={!!selectedActivity} 
        onClose={() => setSelectedActivity(null)} 
      />
    </div>
  );
};

export default ActivityHistory;
