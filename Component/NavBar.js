'use client'
import React from 'react';

export default function NavBar({ dark, onToggleDark }) {
  const menu = [
    'HOME', 'CRM', 'UTILITIES', 'INSURANCE', 'ASSETS', 'MUTUAL',
    'RESEARCH', 'TRANSACT ONLINE', 'GOAL GPS', 'FINANCIAL PLANNING',
    'WEALTH REPORT', 'OTHER'
  ];

  return (
    <header className="bg-red-600 text-white border-b">
      <div className="max-w-[1400px] mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="hidden md:flex gap-3 overflow-x-auto">
            {menu.map((m) => (
              <button
                key={m}
                className="text-sm px-3 py-1 rounded hover:bg-gray-100 dark:hover:bg-gray-700"
              >
                {m}
              </button>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}
