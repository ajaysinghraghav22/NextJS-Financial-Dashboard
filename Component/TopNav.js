'use client'
import React from 'react'
import { Search, Filter, Lightbulb, Settings, Star, User, Bell, Lock, LogOut } from 'lucide-react'

export default function TopNav() {
  return (
    <header className="bg-white dark:bg-gray-800 border-b px-4 py-2">
      <div className="max-w-[1400px] mx-auto flex items-center justify-between">
        
        {/* Logo */}
        <div className="flex items-center gap-3">
          <img src="\wealth-elite-logo.png" alt="Wealth Elite" className="h-8" />
        </div>

        {/* Search Bar */}
        <div className="flex-1 max-w-lg mx-4">
          <div className="flex items-center border rounded bg-gray-50 dark:bg-gray-700 px-2">
            <input
              type="text"
              placeholder="ex. Live portfolio"
              className="flex-1 px-2 py-1 bg-transparent outline-none text-sm"
            />
            <Search size={16} className="text-gray-500" />
          </div>
        </div>

        {/* Icons + Logout */}
        <div className="flex items-center gap-4 text-gray-600 dark:text-gray-300">
          <Filter size={18} />
          <Lightbulb size={18} />
          <Settings size={18} />
          <Star size={18} />
          <User size={18} />
          <Bell size={18} />
          <Lock size={18} />
          <button className="flex items-center gap-1 text-sm text-red-600">
            <LogOut size={16} /> Logout
          </button>
        </div>
      </div>
    </header>
  )
}
