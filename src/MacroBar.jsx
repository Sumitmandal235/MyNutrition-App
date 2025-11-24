import React from 'react';

// Reusable MacroBar Component
const MacroBar = ({ label, current, target, colorClass }) => {
  // Ensure target is not zero to avoid division by zero
  const percentage = target > 0 ? Math.min((current / target) * 100, 100) : 0;

  return (
    <div className="mb-3">
      <div className="flex justify-between text-sm text-amber-700 mb-1">
        <span>{label}</span>
        <span>{Math.round(current)} / {Math.round(target)}</span>
      </div>

      <div className="w-full bg-gray-500 rounded-full h-2.5">
        <div
          className={`${colorClass} h-2.5 rounded-full`}
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
    </div>
  );
};

export default MacroBar;
