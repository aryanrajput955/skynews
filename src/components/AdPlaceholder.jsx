import React from 'react';

const AdPlaceholder = ({ width, height, label }) => {
  return (
    <div 
      className="bg-gray-100 border border-gray-300 flex flex-col items-center justify-center mx-auto my-6 text-gray-400"
      style={{ width: width ? `${width}px` : '100%', height: `${height}px`, maxWidth: '100%' }}
    >
      <span className="text-xs uppercase tracking-widest mb-1">Advertisement</span>
      <span className="font-mono text-sm">{label || `${width} x ${height}`}</span>
    </div>
  );
};

export default AdPlaceholder;
