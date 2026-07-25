import React, { useState } from 'react';
import { FiSliders } from 'react-icons/fi';
import GlobalSearchBar from '../components/search/GlobalSearchBar';
import SearchFilters from '../components/search/SearchFilters';
import SearchResultCard from '../components/search/SearchResultCard';
import PopularSearches from '../components/search/PopularSearches';
import RecentSearches from '../components/search/RecentSearches';
import SavedSearches from '../components/search/SavedSearches';
import EmptySearch from '../components/search/EmptySearch';
import StatCard from '../components/dashboard/StatCard';
import QuickActions from '../components/categories/QuickActions';
import { FiSearch, FiClock, FiGrid, FiBookmark } from 'react-icons/fi';

const mockResults = [
  { id: 1, title: 'Prescription', hospital: 'Apollo Hospital', doctor: 'Dr. Rahul Sharma', category: 'Prescription', date: '20 Jul 2026', description: 'General checkup prescription for fever and cold.' },
  { id: 2, title: 'Blood Test Report', hospital: 'Aster Labs', doctor: '', category: 'Lab Report', date: '18 Jul 2026', description: 'Complete blood count and lipid profile.' },
  { id: 3, title: 'MRI Brain Scan', hospital: 'City Scan Center', doctor: '', category: 'Radiology', date: '15 Jul 2026', description: 'Detailed MRI scan report of the brain.' },
  { id: 4, title: 'Insurance Policy', hospital: 'Star Health', doctor: '', category: 'Insurance', date: '10 Jul 2026', description: 'Annual health insurance renewal document.' },
];

const Search = () => {
  const [query, setQuery] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  const handleSearch = (q) => {
    setSearchQuery(q);
  };

  const handleClear = () => {
    setQuery('');
    setSearchQuery('');
  };

  // Filter mock results based on the query for demonstration
  const filteredResults = searchQuery 
    ? mockResults.filter(r => 
        r.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
        r.hospital.toLowerCase().includes(searchQuery.toLowerCase()) ||
        r.category.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [];

  return (
    <div className="max-w-7xl mx-auto pb-20">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight mb-2">Search Medical Records</h1>
          <p className="text-slate-500 max-w-2xl">Quickly find any medical document using keywords, hospitals, doctors, medicines, or dates.</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-white border border-slate-200 text-slate-700 font-semibold rounded-xl hover:bg-slate-50 shadow-sm transition-colors">
            Recent Searches
          </button>
          <button 
            onClick={() => setShowMobileFilters(!showMobileFilters)}
            className="md:hidden flex items-center gap-2 px-4 py-2 bg-slate-900 text-white font-semibold rounded-xl hover:bg-slate-800 shadow-sm transition-colors"
          >
            <FiSliders /> Filters
          </button>
        </div>
      </div>

      {/* Global Search Bar */}
      <div className="mb-12">
        <GlobalSearchBar query={query} setQuery={setQuery} onSearch={handleSearch} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Sidebar: Filters */}
        <div className={`lg:col-span-3 ${showMobileFilters ? 'block' : 'hidden md:block'}`}>
          <SearchFilters />
        </div>

        {/* Right Content */}
        <div className="lg:col-span-9 flex flex-col gap-8">
          
          {searchQuery ? (
            <>
              {/* Search Results */}
              <div className="flex items-center justify-between mb-2">
                <h2 className="text-xl font-bold text-slate-800">Results for "{searchQuery}"</h2>
                <span className="text-sm font-semibold text-slate-500">{filteredResults.length} found</span>
              </div>

              {filteredResults.length > 0 ? (
                <div className="flex flex-col gap-4">
                  {filteredResults.map(result => (
                    <SearchResultCard key={result.id} result={result} highlightQuery={searchQuery} />
                  ))}
                </div>
              ) : (
                <EmptySearch onClear={handleClear} />
              )}
            </>
          ) : (
            <>
              {/* Default State when no search query */}
              <PopularSearches onSelect={(q) => { setQuery(q); handleSearch(q); }} />
              <RecentSearches onSelect={(q) => { setQuery(q); handleSearch(q); }} />
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-4">
                <SavedSearches onSelect={(q) => { setQuery(q); handleSearch(q); }} />
                <QuickActions />
              </div>
              
              {/* Analytics */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
                <StatCard title="Total Docs" count="65" icon={FiSearch} trend="Indexed" isPositive={true} colorClass="text-blue-600 bg-blue-50" />
                <StatCard title="Recent Searches" count="12" icon={FiClock} trend="This week" isPositive={true} colorClass="text-teal-600 bg-teal-50" />
                <StatCard title="Top Category" count="Rx" icon={FiGrid} trend="Prescriptions" isPositive={true} colorClass="text-purple-600 bg-purple-50" />
                <StatCard title="Saved Searches" count="4" icon={FiBookmark} trend="Active filters" isPositive={true} colorClass="text-emerald-600 bg-emerald-50" />
              </div>
            </>
          )}

        </div>
      </div>
    </div>
  );
};

export default Search;
