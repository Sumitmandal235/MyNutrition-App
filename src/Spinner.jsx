import React from 'react';

// Reusable Spinner Component
const Spinner = ({ className = "w-4 h-4" }) => {
  return (
    <div
      className={`${className} border-2 border-gray-500 border-t-white rounded-full animate-spin`}
      role="status"
      aria-label="loading"
    />
  );
};

export default Spinner;
