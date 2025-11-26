import React from 'react';

export const BackendGenerator: React.FC = () => {
  return (
    <div className="p-8 text-center bg-white rounded-xl border border-gray-200">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Development Environment</h2>
        <p className="text-gray-600 max-w-lg mx-auto">
            You are running the full development version of SnowCost. 
            Code export features are disabled in this view as you already have the source code.
        </p>
    </div>
  );
};
