import React, { useState, useEffect, useRef } from 'react';
import { FiUploadCloud, FiFileText, FiDroplet, FiActivity, FiLink, FiX, FiCopy, FiCheck } from 'react-icons/fi';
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
import { fetchDocuments, uploadDocument, deleteDocument, shareDocuments } from '../services/api';

const MyRecords = () => {
  const [records, setRecords] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeDate, setActiveDate] = useState('Any Time');
  const [viewMode, setViewMode] = useState('grid');
  
  const [previewRecord, setPreviewRecord] = useState(null);
  const [deleteRecord, setDeleteRecord] = useState(null);

  // Sharing states
  const [selectedIds, setSelectedIds] = useState([]);
  const [shareModalOpen, setShareModalOpen] = useState(false);
  const [generatedShareUrl, setGeneratedShareUrl] = useState('');
  const [copied, setCopied] = useState(false);
  const [isSharing, setIsSharing] = useState(false);
  const [isUploading, setIsUploading] = useState(false);

  const fileInputRef = useRef(null);

  // Load records from Express API
  const loadRecords = async () => {
    setIsLoading(true);
    try {
      const data = await fetchDocuments();
      setRecords(data);
    } catch (err) {
      console.error('Error fetching records:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadRecords();
  }, []);

  // Multi-select handler
  const handleToggleSelect = (id) => {
    if (selectedIds.includes(id)) {
      setSelectedIds(selectedIds.filter(x => x !== id));
    } else {
      setSelectedIds([...selectedIds, id]);
    }
  };

  // Trigger file upload from dashboard
  const handleUploadClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  // Convert uploaded file to base64
  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const allowedTypes = ['image/jpeg', 'image/png', 'application/pdf'];
    if (!allowedTypes.includes(file.type)) {
      alert('❌ Unsupported file type. Please upload a PDF or an image (JPG/PNG).');
      return;
    }

    setIsUploading(true);
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = async () => {
      try {
        const base64Data = reader.result;
        await uploadDocument(base64Data, file.name, file.type);
        // Reload list to see newly added record
        await loadRecords();
      } catch (err) {
        console.error('Upload failed:', err);
        alert('Failed to process and classify document.');
      } finally {
        setIsUploading(false);
        // Clear file input
        e.target.value = null;
      }
    };
  };

  // Handle document deletion
  const handleDeleteConfirm = async () => {
    if (!deleteRecord) return;
    try {
      await deleteDocument(deleteRecord.id);
      setRecords(records.filter(r => r.id !== deleteRecord.id));
      setSelectedIds(selectedIds.filter(id => id !== deleteRecord.id));
      setDeleteRecord(null);
    } catch (err) {
      console.error('Delete failed:', err);
    }
  };

  // Handle single card share trigger
  const handleSingleShare = (id) => {
    setSelectedIds([id]);
    handleGenerateQR([id]);
  };

  // Call share API & Open share modal
  const handleGenerateQR = async (idsToShare = selectedIds) => {
    if (idsToShare.length === 0) {
      alert('Please select at least one record to share.');
      return;
    }

    setIsSharing(true);
    try {
      const res = await shareDocuments(idsToShare);
      const shareUrl = `${window.location.origin}/share/${res.shareId}`;
      setGeneratedShareUrl(shareUrl);
      setShareModalOpen(true);
    } catch (err) {
      console.error('Error generating share link:', err);
      alert('Failed to create secure share link.');
    } finally {
      setIsSharing(false);
    }
  };

  // Copy link utility
  const handleCopyLink = () => {
    navigator.clipboard.writeText(generatedShareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Count metrics dynamically based on records
  const totalRecords = records.length;
  const prescriptionCount = records.filter(r => r.category === 'Prescription').length;
  const labReportsCount = records.filter(r => r.category === 'Lab Report').length;
  const sharedRecordsCount = records.filter(r => r.isShared).length;

  // Filter local state based on query/category
  const filteredRecords = records.filter(record => {
    const name = (record.name || record.documentType || '').toLowerCase();
    const provider = (record.provider || record.providerName || '').toLowerCase();
    const summary = (record.summary || '').toLowerCase();
    const query = searchQuery.toLowerCase();

    const matchesSearch = name.includes(query) || provider.includes(query) || summary.includes(query);
    const matchesCategory = activeCategory === 'All' || record.category === activeCategory || record.documentType === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="max-w-7xl mx-auto pb-20 font-sans selection:bg-blue-200">
      
      {/* Hidden File Input */}
      <input 
        type="file" 
        ref={fileInputRef} 
        onChange={handleFileChange} 
        accept="image/jpeg,image/png,application/pdf"
        className="hidden"
      />

      {/* Top Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight mb-2">My Medical Records</h1>
          <p className="text-slate-500 max-w-xl">Manage, organize, search and securely share all your healthcare documents.</p>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={handleUploadClick}
            disabled={isUploading}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-5 py-2.5 rounded-xl shadow-lg shadow-blue-500/20 hover:shadow-blue-500/40 hover:-translate-y-0.5 transition-all disabled:opacity-75 disabled:cursor-not-allowed"
          >
            {isUploading ? (
              <>
                <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Processing OCR...
              </>
            ) : (
              <>
                <FiUploadCloud className="text-lg" /> <span>Upload Record</span>
              </>
            )}
          </button>
          
          <button 
            onClick={() => handleGenerateQR()}
            disabled={selectedIds.length === 0 || isSharing}
            className="flex items-center gap-2 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold px-5 py-2.5 rounded-xl shadow-sm transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSharing ? 'Generating...' : (
              <>
                <BsQrCode className="text-lg" /> <span>Share ({selectedIds.length})</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Statistics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard title="Total Records" count={totalRecords} icon={FiFileText} trend="Synced with Vault" isPositive={true} colorClass="text-blue-600 bg-blue-100" />
        <StatCard title="Prescriptions" count={prescriptionCount} icon={FiDroplet} trend="Active scripts" isPositive={true} colorClass="text-teal-600 bg-teal-100" />
        <StatCard title="Lab Reports" count={labReportsCount} icon={FiActivity} trend="Latest metrics" isPositive={true} colorClass="text-purple-600 bg-purple-100" />
        <StatCard title="Shared Links" count={sharedRecordsCount} icon={FiLink} trend="24h Expiry active" isPositive={true} colorClass="text-green-600 bg-green-100" />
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
      {isLoading ? (
        <div className="flex flex-col items-center justify-center py-20 gap-4">
          <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-slate-500 font-semibold">Syncing vault records...</p>
        </div>
      ) : filteredRecords.length > 0 ? (
        <div className={viewMode === 'grid' 
          ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 animate-in fade-in duration-300" 
          : "flex flex-col gap-4 animate-in fade-in duration-300"
        }>
          {filteredRecords.map((record) => (
            <RecordCard 
              key={record.id} 
              record={record} 
              isSelected={selectedIds.includes(record.id)}
              onToggleSelect={handleToggleSelect}
              onPreview={setPreviewRecord} 
              onDelete={setDeleteRecord} 
              onShare={handleSingleShare}
            />
          ))}
        </div>
      ) : (
        <EmptyState onUpload={handleUploadClick} />
      )}

      {/* QR Code Sharing Modal */}
      {shareModalOpen && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-in fade-in duration-200">
          <div className="bg-white max-w-md w-full rounded-3xl p-8 border border-slate-200 shadow-2xl relative space-y-6 text-center animate-in zoom-in-95 duration-200">
            <button 
              onClick={() => setShareModalOpen(false)}
              className="absolute top-4 right-4 p-2 rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
            >
              <FiX className="text-xl" />
            </button>
            
            <div className="space-y-2">
              <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">Share Records Securely</h2>
              <p className="text-sm text-slate-400 font-medium">Scan QR code or copy link to view selected documents.</p>
            </div>

            {/* QR Code Image */}
            <div className="w-60 h-60 bg-slate-50 border border-slate-200 rounded-3xl mx-auto flex items-center justify-center overflow-hidden shadow-inner p-4">
              <img 
                src={`https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(generatedShareUrl)}`} 
                alt="QR Code" 
                className="w-full h-full object-contain"
              />
            </div>

            {/* Copy Link Input Bar */}
            <div className="flex gap-2 bg-slate-50 border border-slate-200 p-2 rounded-2xl">
              <input 
                type="text" 
                value={generatedShareUrl} 
                readOnly 
                className="flex-1 bg-transparent px-2 text-xs font-mono font-bold text-slate-600 outline-none select-all"
              />
              <button 
                onClick={handleCopyLink}
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold p-2.5 rounded-xl shadow-md shadow-blue-500/20 transition-all flex items-center gap-1.5"
              >
                {copied ? <FiCheck /> : <FiCopy />}
                <span className="text-xs font-semibold">{copied ? 'Copied!' : 'Copy'}</span>
              </button>
            </div>

            <div className="text-[10px] text-amber-500 bg-amber-50 border border-amber-100 px-4 py-2.5 rounded-xl font-bold flex items-center justify-center gap-1.5 leading-normal">
              ⏱️ Link expires automatically after 24 hours.
            </div>
          </div>
        </div>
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
        onConfirm={handleDeleteConfirm}
      />

      <FloatingUpload />
    </div>
  );
};

export default MyRecords;
