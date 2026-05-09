import React, { useState } from 'react';
import {
  ShoppingCart, BarChart3, List, Settings,
  Zap, ChevronLeft, ChevronRight,
} from 'lucide-react';

const navItems = [
  { id: 'pos',         label: 'POS System',  icon: ShoppingCart },
  { id: 'analytics',  label: 'Analytics',   icon: BarChart3    },
  { id: 'transactions',label: 'Transactions',icon: List         },
  { id: 'settings',   label: 'Settings',    icon: Settings     },
];

const Sidebar = ({ activeView, onViewChange, collapsed, onToggle }) => (
  <aside className="fixed top-0 left-0 h-full z-30 flex flex-col transition-all duration-300"
    style={{
      width: collapsed ? 72 : 220,
      background: 'rgba(10,15,30,0.92)',
      backdropFilter: 'blur(20px)',
      borderRight: '1px solid rgba(99,102,241,0.18)',
    }}>
    {/* Logo */}
    <div className="flex items-center gap-3 px-4 py-5 border-b flex-shrink-0" style={{ borderColor: 'rgba(99,102,241,0.2)' }}>
      <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
        style={{ background: 'linear-gradient(135deg, #06b6d4, #8b5cf6)', boxShadow: '0 4px 12px rgba(6,182,212,0.4)' }}>
        <Zap size={18} className="text-white" />
      </div>
      {!collapsed && (
        <div>
          <p className="text-sm font-bold text-white leading-tight">MerchantIQ</p>
          <p className="text-xs text-slate-400">Retail Pro</p>
        </div>
      )}
    </div>

    {/* Nav */}
    <nav className="flex-1 px-2.5 py-4 space-y-1 overflow-y-auto">
      {navItems.map(({ id, label, icon: Icon }) => {
        const isActive = activeView === id;
        return (
          <button key={id} onClick={() => onViewChange(id)}
            className="w-full flex items-center gap-3 px-3.5 py-3 rounded-xl text-sm font-medium transition-all duration-200"
            style={isActive
              ? { background: 'rgba(6,182,212,0.15)', color: '#06b6d4', borderLeft: '3px solid #06b6d4', paddingLeft: 'calc(0.875rem - 3px)', boxShadow: '0 0 16px rgba(6,182,212,0.15)' }
              : { color: '#64748b', borderLeft: '3px solid transparent', paddingLeft: 'calc(0.875rem - 3px)' }}
            onMouseEnter={e => { if (!isActive) { e.currentTarget.style.background = 'rgba(6,182,212,0.06)'; e.currentTarget.style.color = '#94a3b8'; } }}
            onMouseLeave={e => { if (!isActive) { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#64748b'; } }}
          >
            <Icon size={17} className="flex-shrink-0" />
            {!collapsed && <span>{label}</span>}
          </button>
        );
      })}
    </nav>

    {/* Collapse */}
    <div className="p-3 border-t flex-shrink-0" style={{ borderColor: 'rgba(99,102,241,0.15)' }}>
      <button onClick={onToggle}
        className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-xl text-xs font-medium transition-all duration-200"
        style={{ color: '#64748b' }}
        onMouseEnter={e => { e.currentTarget.style.background = 'rgba(6,182,212,0.08)'; e.currentTarget.style.color = '#06b6d4'; }}
        onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#64748b'; }}>
        {collapsed ? <ChevronRight size={16} /> : <><ChevronLeft size={16} /><span>Collapse</span></>}
      </button>
    </div>
  </aside>
);

export default Sidebar;
