'use client'
import React from 'react';

export default function TimeFilter({ selected, onChange }) {
  const options = [3, 7, 10, 30];

  return (
    <div className="flex gap-2">
      {options.map((o) => (
        <button
          key={o}
          onClick={() => onChange(o)}
          className={`px-3 py-1 rounded text-sm ${
            selected === o ? 'bg-red-500 text-white' : 'bg-white dark:bg-gray-700'
          }`}
        >
          {o} Days
        </button>
      ))}
    </div>
  );
}
