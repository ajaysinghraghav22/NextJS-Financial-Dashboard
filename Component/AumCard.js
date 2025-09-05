import React from 'react';

export default function AumCard({ data, title = 'AUM', loading = false }) {
  return (
    <div className="card flex flex-col justify-between">
      <div className="flex justify-between items-start">
        <div>
          <p className="text-xs text-gray-500 dark:text-gray-300">Current</p>
          <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            {title} {loading ? '...' : (data?.value ?? '12.19 Cr')}
          </h3>
          <p className="text-sm text-green-600 mt-1">
            {data?.mom ?? '+0.77% MoM'}
          </p>
        </div>
        <div>
          <button className="text-sm bg-white border px-3 py-1 rounded text-red-600">
            View Report
          </button>
        </div>
      </div>
    </div>
  );
}
