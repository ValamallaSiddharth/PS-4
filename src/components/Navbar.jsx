import React, { useState } from 'react';
import {
  Search,
  Bell,
  Sun,
  Moon,
  ChevronDown,
  User,
} from 'lucide-react';

const Navbar = ({ darkMode, onToggleDark }) => {
  const [searchFocus, setSearchFocus] = useState(false);

  return (
    <header
      className="fixed top-0 right-0 z-20 flex items-center justify-between px-6 py-3.5 glass"
      style={{
        left: 'var(--sidebar-width, 240px)',
        borderBottom: '1px solid rgba(99, 102, 241, 0.2)',
        transition: 'left 0.3s ease',
      }}
    >
      {/* Left: Title + Breadcrumb */}
      <div>
        <h1 className="text-base font-semibold text-white leading-tight">
          Merchant Dashboard
        </h1>
        <p className="text-xs text-slate-500">
          {new Date().toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
        </p>
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-3">
        {/* Search */}
        <div
          className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all duration-300 ${
            searchFocus
              ? 'bg-cyan-500/10 border border-cyan-500/50 shadow-lg shadow-cyan-500/10'
              : 'bg-slate-800/60 border border-slate-700/50'
          }`}
        >
          <Search size={15} className={searchFocus ? 'text-cyan-400' : 'text-slate-500'} />
          <input
            type="text"
            placeholder="Search anything..."
            onFocus={() => setSearchFocus(true)}
            onBlur={() => setSearchFocus(false)}
            className="bg-transparent text-sm text-white placeholder-slate-500 outline-none w-48 md:w-64"
          />
        </div>

        {/* Notifications */}
        <button className="relative p-2.5 rounded-xl bg-slate-800/60 border border-slate-700/50 text-slate-400 hover:text-cyan-400 hover:border-cyan-500/30 hover:bg-cyan-500/10 transition-all duration-200">
          <Bell size={17} />
          <span
            className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full"
            style={{ background: '#06b6d4', boxShadow: '0 0 6px rgba(6,182,212,0.8)' }}
          />
        </button>

        {/* Dark Mode Toggle */}
        <button
          onClick={onToggleDark}
          className="p-2.5 rounded-xl bg-slate-800/60 border border-slate-700/50 text-slate-400 hover:text-amber-400 hover:border-amber-500/30 hover:bg-amber-500/10 transition-all duration-200"
        >
          {darkMode ? <Sun size={17} /> : <Moon size={17} />}
        </button>

        {/* User Profile */}
        <button className="flex items-center gap-2.5 pl-3 pr-3 py-2 rounded-xl bg-slate-800/60 border border-slate-700/50 hover:border-indigo-500/40 hover:bg-indigo-500/10 transition-all duration-200 group">
          <div
            className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0"
            style={{ background: 'linear-gradient(135deg, #8b5cf6, #06b6d4)' }}
          >
            <User size={14} className="text-white" />
          </div>
          <div className="hidden md:block text-left">
            <p className="text-xs font-semibold text-white leading-tight">Siddharth V.</p>
            <p className="text-xs text-slate-500 leading-tight">Admin</p>
          </div>
          <ChevronDown size={13} className="text-slate-500 group-hover:text-indigo-400 transition-colors" />
        </button>
      </div>
    </header>
  );
};

export default Navbar;
