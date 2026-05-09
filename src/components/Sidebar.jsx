import React from 'react';
import { ShoppingCart, BarChart3, ClipboardList, Settings, Zap, ChevronLeft, ChevronRight, Store } from 'lucide-react';

const navItems = [
  { id: 'pos',          label: 'POS System',   icon: ShoppingCart,  desc: 'Sell & Bill' },
  { id: 'analytics',   label: 'Analytics',    icon: BarChart3,     desc: 'Reports & Charts' },
  { id: 'transactions',label: 'Transactions', icon: ClipboardList, desc: 'Order History' },
  { id: 'settings',    label: 'Settings',     icon: Settings,      desc: 'Configure' },
];

const Sidebar = ({ activeView, onViewChange, collapsed, onToggle }) => (
  <aside style={{
    position: 'fixed', top: 0, left: 0, height: '100%', zIndex: 40,
    width: collapsed ? 72 : 228,
    display: 'flex', flexDirection: 'column',
    background: 'linear-gradient(180deg, #060d1f 0%, #080f20 50%, #060b1a 100%)',
    borderRight: '1px solid rgba(99,102,241,0.2)',
    transition: 'width 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    boxShadow: '4px 0 32px rgba(0,0,0,0.5)',
  }}>
    {/* ── Logo ── */}
    <div style={{
      display: 'flex', alignItems: 'center', gap: 12,
      padding: '20px 16px 18px',
      borderBottom: '1px solid rgba(255,255,255,0.05)',
      flexShrink: 0,
      overflow: 'hidden',
    }}>
      <div style={{
        width: 38, height: 38, borderRadius: 12, flexShrink: 0,
        background: 'linear-gradient(135deg, #06b6d4, #8b5cf6)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        boxShadow: '0 4px 16px rgba(6,182,212,0.5), 0 0 0 1px rgba(6,182,212,0.3)',
      }}>
        <Zap size={20} color="#fff" />
      </div>
      {!collapsed && (
        <div style={{ overflow: 'hidden' }}>
          <p style={{ fontSize: 15, fontWeight: 900, color: '#f1f5f9', lineHeight: 1, whiteSpace: 'nowrap' }}>MerchantIQ</p>
          <p style={{ fontSize: 10, color: '#475569', marginTop: 2, fontWeight: 500, whiteSpace: 'nowrap' }}>Retail Pro · v2.0</p>
        </div>
      )}
    </div>

    {/* ── Store info badge ── */}
    {!collapsed && (
      <div style={{ margin: '12px 12px 0', padding: '10px 12px', borderRadius: 12, background: 'rgba(6,182,212,0.06)', border: '1px solid rgba(6,182,212,0.15)', flexShrink: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Store size={13} color="#06b6d4" />
          <div>
            <p style={{ fontSize: 11, fontWeight: 700, color: '#e2e8f0', lineHeight: 1 }}>Siddharth Stores</p>
            <p style={{ fontSize: 9, color: '#475569', marginTop: 1 }}>General & Grocery Store</p>
          </div>
        </div>
      </div>
    )}

    {/* ── Navigation ── */}
    <nav style={{ flex: 1, overflowY: 'auto', padding: '16px 10px', display: 'flex', flexDirection: 'column', gap: 4 }}>
      {!collapsed && (
        <p style={{ fontSize: 9, fontWeight: 700, color: '#334155', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 4, paddingLeft: 8 }}>
          NAVIGATION
        </p>
      )}
      {navItems.map(({ id, label, desc, icon: Icon }) => {
        const isActive = activeView === id;
        return (
          <button
            key={id}
            onClick={() => onViewChange(id)}
            title={collapsed ? label : undefined}
            style={{
              width: '100%', textAlign: 'left',
              display: 'flex', alignItems: 'center', gap: 12,
              padding: collapsed ? '12px 0' : '11px 12px',
              justifyContent: collapsed ? 'center' : 'flex-start',
              borderRadius: 14, border: 'none', cursor: 'pointer',
              background: isActive
                ? 'linear-gradient(135deg, rgba(6,182,212,0.18), rgba(139,92,246,0.12))'
                : 'transparent',
              boxShadow: isActive ? 'inset 0 0 0 1px rgba(6,182,212,0.35), 0 4px 16px rgba(6,182,212,0.12)' : 'none',
              transition: 'all 0.2s ease',
              position: 'relative',
              overflow: 'hidden',
            }}
            onMouseEnter={e => {
              if (!isActive) {
                e.currentTarget.style.background = 'rgba(255,255,255,0.04)';
                e.currentTarget.style.boxShadow = 'inset 0 0 0 1px rgba(255,255,255,0.07)';
              }
            }}
            onMouseLeave={e => {
              if (!isActive) {
                e.currentTarget.style.background = 'transparent';
                e.currentTarget.style.boxShadow = 'none';
              }
            }}
          >
            {/* Active indicator */}
            {isActive && (
              <div style={{
                position: 'absolute', left: 0, top: '50%', transform: 'translateY(-50%)',
                width: 3, height: '60%', borderRadius: '0 3px 3px 0',
                background: 'linear-gradient(180deg, #06b6d4, #8b5cf6)',
              }} />
            )}

            {/* Icon */}
            <div style={{
              width: 34, height: 34, borderRadius: 10, flexShrink: 0,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              background: isActive
                ? 'linear-gradient(135deg, #06b6d4, #8b5cf6)'
                : 'rgba(255,255,255,0.05)',
              boxShadow: isActive ? '0 4px 12px rgba(6,182,212,0.4)' : 'none',
              transition: 'all 0.2s',
            }}>
              <Icon size={16} color={isActive ? '#fff' : '#64748b'} />
            </div>

            {!collapsed && (
              <div style={{ overflow: 'hidden' }}>
                <p style={{ fontSize: 13, fontWeight: isActive ? 700 : 500, color: isActive ? '#e2e8f0' : '#64748b', lineHeight: 1, whiteSpace: 'nowrap' }}>
                  {label}
                </p>
                <p style={{ fontSize: 10, color: isActive ? '#94a3b8' : '#374151', marginTop: 2, whiteSpace: 'nowrap' }}>{desc}</p>
              </div>
            )}
          </button>
        );
      })}
    </nav>

    {/* ── Collapse toggle ── */}
    <div style={{ padding: '12px 10px', borderTop: '1px solid rgba(255,255,255,0.05)', flexShrink: 0 }}>
      <button
        onClick={onToggle}
        style={{
          width: '100%', padding: '10px', borderRadius: 12, border: '1px solid rgba(255,255,255,0.06)',
          background: 'rgba(255,255,255,0.03)', cursor: 'pointer',
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
          color: '#475569', fontSize: 11, fontWeight: 600, transition: 'all 0.2s',
        }}
        onMouseEnter={e => { e.currentTarget.style.background = 'rgba(6,182,212,0.08)'; e.currentTarget.style.color = '#06b6d4'; e.currentTarget.style.borderColor = 'rgba(6,182,212,0.2)'; }}
        onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.03)'; e.currentTarget.style.color = '#475569'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)'; }}
      >
        {collapsed ? <ChevronRight size={15} /> : <><ChevronLeft size={15} /> <span>Collapse</span></>}
      </button>
    </div>
  </aside>
);

export default Sidebar;
