import React from 'react';

const ChartLoader = () => (
  <div 
    className="flex items-center justify-center h-full"
    role="alert"
    aria-busy="true"
    aria-label="Loading chart data"
  >
    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
  </div>
);

export default ChartLoader;