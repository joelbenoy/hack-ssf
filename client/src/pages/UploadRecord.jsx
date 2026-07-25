import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiList } from 'react-icons/fi';
import UploadDropzone from '../components/upload/UploadDropzone';
import CategorySelector from '../components/upload/CategorySelector';
import UploadCard from '../components/upload/UploadCard';
import PreviewDrawer from '../components/upload/PreviewDrawer';
import RecentUploads from '../components/upload/RecentUploads';
import SecurityNotice from '../components/upload/SecurityNotice';
import SuccessModal from '../components/upload/SuccessModal';

const ocrStages = [
  'Reading Document...',
  'Extracting Text...',
  'Detecting Hospital...',
  'Detecting Category...',
  'Completed'
];

const UploadRecord = () => {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState('prescription');
  const [file, setFile] = useState(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [ocrStageIndex, setOcrStageIndex] = useState(-1);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  // Mock Upload Progress
  useEffect(() => {
    if (file && uploadProgress < 100) {
      const timer = setTimeout(() => {
        setUploadProgress(prev => Math.min(prev + Math.floor(Math.random() * 15) + 10, 100));
      }, 300);
      return () => clearTimeout(timer);
    } else if (uploadProgress === 100 && ocrStageIndex === -1) {
      setOcrStageIndex(0);
    }
  }, [file, uploadProgress, ocrStageIndex]);

  // Mock OCR Processing
  useEffect(() => {
    if (ocrStageIndex >= 0 && ocrStageIndex < ocrStages.length - 1) {
      const timer = setTimeout(() => {
        setOcrStageIndex(prev => prev + 1);
      }, 1500); // 1.5 seconds per OCR stage
      return () => clearTimeout(timer);
    } else if (ocrStageIndex === ocrStages.length - 1) {
      // Finished processing
      const timer = setTimeout(() => {
        setShowSuccessModal(true);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [ocrStageIndex]);

  const handleUpload = (fileName) => {
    setFile({ name: fileName, size: '2.4 MB' });
    setUploadProgress(0);
    setOcrStageIndex(-1);
    setShowSuccessModal(false);
  };

  const handleRemoveFile = () => {
    setFile(null);
    setUploadProgress(0);
    setOcrStageIndex(-1);
  };

  const resetUpload = () => {
    setFile(null);
    setUploadProgress(0);
    setOcrStageIndex(-1);
    setShowSuccessModal(false);
  };

  return (
    <div className="max-w-7xl mx-auto pb-20">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight mb-2">Upload Medical Records</h1>
          <p className="text-slate-500 max-w-xl">Securely upload and organize your healthcare documents.</p>
        </div>
        <button 
          onClick={() => navigate('/dashboard/records')}
          className="flex items-center justify-center gap-2 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-medium px-5 py-2.5 rounded-xl shadow-sm transition-all w-full md:w-auto"
        >
          <FiList /> View My Records
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Upload Area */}
        <div className="lg:col-span-7 xl:col-span-8 flex flex-col gap-8">
          
          <div className="bg-white rounded-3xl p-6 md:p-8 border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-800 mb-6">1. Select Document Category</h3>
            <CategorySelector selectedCategory={selectedCategory} onSelect={setSelectedCategory} />
            
            <div className="mt-8 mb-6">
              <h3 className="text-lg font-bold text-slate-800 mb-4">2. Upload File</h3>
              {!file ? (
                <UploadDropzone onUpload={handleUpload} />
              ) : (
                <UploadCard 
                  file={file} 
                  progress={uploadProgress} 
                  onRemove={handleRemoveFile} 
                  categoryName={selectedCategory}
                  onPreview={() => {}} // Could open modal, but we have side panel
                />
              )}
            </div>
          </div>

          {/* Recent Uploads */}
          <RecentUploads />
          
        </div>

        {/* Right Column: Preview & Status */}
        <div className="lg:col-span-5 xl:col-span-4 flex flex-col">
          <div className="sticky top-6">
            <PreviewDrawer 
              file={file} 
              ocrStatus={ocrStageIndex >= 0 ? ocrStages[ocrStageIndex] : null} 
            />
            <SecurityNotice />
          </div>
        </div>
      </div>

      <SuccessModal isOpen={showSuccessModal} onUploadAnother={resetUpload} />
    </div>
  );
};

export default UploadRecord;
