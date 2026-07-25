import React from 'react';

const UploadProgress = ({ progress }) => {
  return (
    <div className="w-full mt-3">
      <div className="flex justify-between text-xs font-semibold text-slate-500 mb-1.5">
        <span>Uploading...</span>
        <span>{progress}%</span>
      </div>
      <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
        <div 
          className="h-full bg-blue-500 rounded-full transition-all duration-300 ease-out"
          style={{ width: `${progress}%` }}
        >
          {/* Animated shine effect */}
          <div className="w-full h-full bg-white/20 animate-[pulse_1.5s_ease-in-out_infinite]"></div>
        </div>
      </div>
    </div>
  );
};

export default UploadProgress;
