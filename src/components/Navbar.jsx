import React, { useState } from 'react';
import { Search, Bell, Sun, Moon, User, ChevronDown, Sparkles } from 'lucide-react';

const VIEW_META = {
  pos:          { label: 'POS System',         emoji: '🛒', color: '#06b6d4' },
  analytics:    { label: 'Analytics Dashboard', emoji: '📊', color: '#8b5cf6' },
  transactions: { label: 'Transactions',        emoji: '📋', color: '#10b981' },
  settings:     { label: 'Settings',            emoji: '⚙️', color: '#f59e0b' },
};

const Navbar = ({ activeView, sidebarWidth, darkMode, onToggleDark }) => {
  const [focused, setFocused] = useState(false);
  const meta = VIEW_META[activeView] || VIEW_META.pos;
  const now = new Date().toLocaleDateString('en-IN', { weekday: 'short', day: '2-digit', month: 'short', year: 'numeric' });

  return (
    <header style={{
      position: 'fixed', top: 0, right: 0,
      left: sidebarWidth, height: 64, zIndex: 30,
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '0 20px',
      background: 'rgba(6,11,24,0.92)',
      backdropFilter: 'blur(24px)',
      WebkitBackdropFilter: 'blur(24px)',
      borderBottom: '1px solid rgba(255,255,255,0.06)',
      boxShadow: '0 1px 0 rgba(6,182,212,0.08), 0 4px 24px rgba(0,0,0,0.4)',
      transition: 'left 0.3s cubic-bezier(0.4,0,0.2,1)',
    }}>
      {/* Left: breadcrumb */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{
          display: 'flex', alignItems: 'center', gap: 8,
          padding: '6px 12px', borderRadius: 12,
          background: `${meta.color}12`,
          border: `1px solid ${meta.color}30`,
        }}>
          <span style={{ fontSize: 16 }}>{meta.emoji}</span>
          <span style={{ fontSize: 13, fontWeight: 700, color: meta.color }}>{meta.label}</span>
        </div>
        <span style={{ fontSize: 11, color: '#334155', fontWeight: 500 }}>{now}</span>
      </div>

      {/* Right: controls */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        {/* Search */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: 8,
          padding: '8px 14px', borderRadius: 12,
          background: focused ? 'rgba(6,182,212,0.08)' : 'rgba(255,255,255,0.04)',
          border: focused ? '1px solid rgba(6,182,212,0.5)' : '1px solid rgba(255,255,255,0.07)',
          boxShadow: focused ? '0 0 0 3px rgba(6,182,212,0.12), 0 4px 16px rgba(6,182,212,0.1)' : 'none',
          transition: 'all 0.2s ease', width: focused ? 240 : 200,
        }}>
          <Search size={14} color={focused ? '#06b6d4' : '#475569'} />
          <input
            type="text" placeholder="Search products, customers..."
            onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
            style={{
              background: 'transparent', border: 'none', outline: 'none',
              fontSize: 12, color: '#f1f5f9', width: '100%',
              '::placeholder': { color: '#334155' },
            }}
          />
          {focused && (
            <kbd style={{ fontSize: 9, color: '#475569', background: 'rgba(255,255,255,0.05)', padding: '1px 5px', borderRadius: 4, border: '1px solid rgba(255,255,255,0.1)', whiteSpace: 'nowrap' }}>
              ESC
            </kbd>
          )}
        </div>

        {/* Notification */}
        <button style={{
          position: 'relative', width: 38, height: 38, borderRadius: 11,
          background: 'rgba(255,255,255,0.04)',
          border: '1px solid rgba(255,255,255,0.07)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          cursor: 'pointer', color: '#64748b', transition: 'all 0.2s',
        }}
          onMouseEnter={e => { e.currentTarget.style.background = 'rgba(6,182,212,0.1)'; e.currentTarget.style.borderColor = 'rgba(6,182,212,0.3)'; e.currentTarget.style.color = '#06b6d4'; }}
          onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.04)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)'; e.currentTarget.style.color = '#64748b'; }}>
          <Bell size={16} />
          <div style={{
            position: 'absolute', top: 7, right: 7, width: 7, height: 7, borderRadius: '50%',
            background: '#06b6d4', border: '1.5px solid #060b18',
            boxShadow: '0 0 6px rgba(6,182,212,1)',
          }} />
        </button>

        {/* Dark mode */}
        <button onClick={onToggleDark} style={{
          width: 38, height: 38, borderRadius: 11,
          background: 'rgba(255,255,255,0.04)',
          border: '1px solid rgba(255,255,255,0.07)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          cursor: 'pointer', color: '#64748b', transition: 'all 0.2s',
        }}
          onMouseEnter={e => { e.currentTarget.style.background = 'rgba(245,158,11,0.1)'; e.currentTarget.style.borderColor = 'rgba(245,158,11,0.3)'; e.currentTarget.style.color = '#f59e0b'; }}
          onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.04)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)'; e.currentTarget.style.color = '#64748b'; }}>
          {darkMode ? <Sun size={16} /> : <Moon size={16} />}
        </button>

        {/* Divider */}
        <div style={{ width: 1, height: 24, background: 'rgba(255,255,255,0.06)' }} />

        {/* Profile */}
        <button style={{
          display: 'flex', alignItems: 'center', gap: 10,
          padding: '6px 10px 6px 6px', borderRadius: 13,
          background: 'rgba(255,255,255,0.04)',
          border: '1px solid rgba(255,255,255,0.07)',
          cursor: 'pointer', transition: 'all 0.2s',
        }}
          onMouseEnter={e => { e.currentTarget.style.background = 'rgba(139,92,246,0.1)'; e.currentTarget.style.borderColor = 'rgba(139,92,246,0.3)'; }}
          onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.04)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)'; }}>
          <div style={{
            width: 30, height: 30, borderRadius: 10,
            background: 'linear-gradient(135deg, #8b5cf6, #06b6d4)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 0 0 2px rgba(139,92,246,0.3)',
          }}>
            <span style={{ fontSize: 12, fontWeight: 800, color: '#fff' }}>S</span>
          </div>
          <div style={{ textAlign: 'left' }}>
            <p style={{ fontSize: 12, fontWeight: 700, color: '#e2e8f0', lineHeight: 1, whiteSpace: 'nowrap' }}>Siddharth V.</p>
            <p style={{ fontSize: 10, color: '#475569', marginTop: 1, whiteSpace: 'nowrap' }}>Store Admin</p>
          </div>
          <ChevronDown size={13} color="#475569" />
        </button>
      </div>
    </header>
  );
};

export default Navbar;
