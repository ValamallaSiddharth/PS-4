import React, { useState } from 'react';
import { Search, Bell, Sun, Moon, User, ChevronDown } from 'lucide-react';

const viewTitles = {
  pos:          { title: 'POS System',         sub: 'Point of Sale — Sell & Bill' },
  analytics:    { title: 'Analytics Dashboard', sub: 'Sales trends & business insights' },
  transactions: { title: 'Transactions',        sub: 'Full payment & order history' },
  settings:     { title: 'Settings',            sub: 'Configure your store' },
};

const Navbar = ({ activeView, sidebarWidth, darkMode, onToggleDark }) => {
  const [focused, setFocused] = useState(false);
  const { title, sub } = viewTitles[activeView] || viewTitles.pos;

  return (
    <header className="fixed top-0 right-0 z-20 flex items-center justify-between px-5 py-3"
      style={{
        left: sidebarWidth,
        height: 64,
        background: 'rgba(10,15,30,0.88)',
        backdropFilter: 'blur(16px)',
        borderBottom: '1px solid rgba(99,102,241,0.18)',
        transition: 'left 0.3s ease',
      }}>
      {/* Left */}
      <div>
        <h1 className="text-sm font-bold text-white leading-tight">{title}</h1>
        <p className="text-xs text-slate-500">{sub}</p>
      </div>

      {/* Right */}
      <div className="flex items-center gap-2.5">
        {/* Search */}
        <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl transition-all duration-200"
          style={{
            background: focused ? 'rgba(6,182,212,0.08)' : 'rgba(30,41,59,0.8)',
            border: focused ? '1px solid rgba(6,182,212,0.4)' : '1px solid rgba(51,65,85,0.6)',
          }}>
          <Search size={14} style={{ color: focused ? '#06b6d4' : '#64748b' }} />
          <input type="text" placeholder="Search..."
            onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
            className="bg-transparent text-xs text-white placeholder-slate-500 outline-none w-40 md:w-56" />
        </div>

        {/* Notifications */}
        <button className="relative p-2.5 rounded-xl transition-all duration-200"
          style={{ background: 'rgba(30,41,59,0.8)', border: '1px solid rgba(51,65,85,0.5)', color: '#64748b' }}
          onMouseEnter={e => { e.currentTarget.style.color = '#06b6d4'; e.currentTarget.style.borderColor = 'rgba(6,182,212,0.3)'; }}
          onMouseLeave={e => { e.currentTarget.style.color = '#64748b'; e.currentTarget.style.borderColor = 'rgba(51,65,85,0.5)'; }}>
          <Bell size={16} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-cyan-400"
            style={{ boxShadow: '0 0 6px rgba(6,182,212,0.8)' }} />
        </button>

        {/* Dark mode */}
        <button onClick={onToggleDark}
          className="p-2.5 rounded-xl transition-all duration-200"
          style={{ background: 'rgba(30,41,59,0.8)', border: '1px solid rgba(51,65,85,0.5)', color: '#64748b' }}
          onMouseEnter={e => { e.currentTarget.style.color = '#f59e0b'; e.currentTarget.style.borderColor = 'rgba(245,158,11,0.3)'; }}
          onMouseLeave={e => { e.currentTarget.style.color = '#64748b'; e.currentTarget.style.borderColor = 'rgba(51,65,85,0.5)'; }}>
          {darkMode ? <Sun size={16} /> : <Moon size={16} />}
        </button>

        {/* User */}
        <button className="flex items-center gap-2.5 pl-3 pr-3 py-2 rounded-xl transition-all duration-200"
          style={{ background: 'rgba(30,41,59,0.8)', border: '1px solid rgba(51,65,85,0.5)' }}
          onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(139,92,246,0.4)'}
          onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(51,65,85,0.5)'}>
          <div className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0"
            style={{ background: 'linear-gradient(135deg, #8b5cf6, #06b6d4)' }}>
            <User size={13} className="text-white" />
          </div>
          <div className="hidden md:block text-left">
            <p className="text-xs font-semibold text-white leading-tight">Siddharth V.</p>
            <p className="text-xs text-slate-500 leading-tight">Store Admin</p>
          </div>
          <ChevronDown size={12} className="text-slate-500" />
        </button>
      </div>
    </header>
  );
};

export default Navbar;
