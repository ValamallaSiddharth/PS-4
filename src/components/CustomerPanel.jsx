import React, { useState } from 'react';
import { Search, CreditCard, ChevronRight, UserCircle2 } from 'lucide-react';

const avatarGradients = [
  'linear-gradient(135deg, #06b6d4, #3b82f6)',
  'linear-gradient(135deg, #8b5cf6, #ec4899)',
  'linear-gradient(135deg, #10b981, #06b6d4)',
  'linear-gradient(135deg, #f59e0b, #ef4444)',
  'linear-gradient(135deg, #3b82f6, #8b5cf6)',
  'linear-gradient(135deg, #ec4899, #f59e0b)',
  'linear-gradient(135deg, #06b6d4, #10b981)',
  'linear-gradient(135deg, #6366f1, #8b5cf6)',
  'linear-gradient(135deg, #ef4444, #f59e0b)',
  'linear-gradient(135deg, #14b8a6, #3b82f6)',
];

const CustomerPanel = ({ customers, selectedCustomer, onSelectCustomer }) => {
  const [search, setSearch] = useState('');
  const [searchFocus, setSearchFocus] = useState(false);

  const filtered = customers.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) || c.phone.includes(search)
  );

  const getUsagePct = (c) => Math.round((c.creditUsed / c.creditLimit) * 100);
  const getUsageColor = (pct) => pct >= 80 ? '#ef4444' : pct >= 50 ? '#f59e0b' : '#10b981';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      {/* Header */}
      <div style={{ padding: '16px 12px 10px', borderBottom: '1px solid rgba(99,102,241,0.12)', flexShrink: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
          <UserCircle2 size={15} color="#06b6d4" />
          <span style={{ fontSize: 11, fontWeight: 700, color: '#94a3b8', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
            Customers
          </span>
          <span style={{
            marginLeft: 'auto', padding: '1px 8px', borderRadius: 20,
            fontSize: 10, fontWeight: 700, background: 'rgba(6,182,212,0.12)',
            color: '#06b6d4', border: '1px solid rgba(6,182,212,0.25)',
          }}>
            {customers.length}
          </span>
        </div>

        {/* Search */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: 8,
          padding: '8px 12px', borderRadius: 12,
          background: searchFocus ? 'rgba(6,182,212,0.06)' : 'rgba(15,23,42,0.8)',
          border: searchFocus ? '1px solid rgba(6,182,212,0.4)' : '1px solid rgba(51,65,85,0.5)',
          transition: 'all 0.2s',
        }}>
          <Search size={13} color={searchFocus ? '#06b6d4' : '#475569'} />
          <input
            type="text"
            placeholder="Search..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            onFocus={() => setSearchFocus(true)}
            onBlur={() => setSearchFocus(false)}
            style={{
              background: 'transparent', border: 'none', outline: 'none',
              fontSize: 12, color: '#f1f5f9', width: '100%',
            }}
          />
        </div>
      </div>

      {/* List */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '8px 10px', display: 'flex', flexDirection: 'column', gap: 6 }}>
        {filtered.map(c => {
          const pct = getUsagePct(c);
          const color = getUsageColor(pct);
          const isSelected = selectedCustomer?.id === c.id;
          const grad = avatarGradients[(c.id - 1) % avatarGradients.length];

          return (
            <button
              key={c.id}
              onClick={() => onSelectCustomer(c)}
              style={{
                width: '100%', textAlign: 'left', padding: '11px 12px',
                borderRadius: 14, cursor: 'pointer',
                background: isSelected
                  ? 'linear-gradient(135deg, rgba(6,182,212,0.14), rgba(139,92,246,0.1))'
                  : 'rgba(13,19,38,0.7)',
                border: isSelected
                  ? '1px solid rgba(6,182,212,0.45)'
                  : '1px solid rgba(99,102,241,0.12)',
                boxShadow: isSelected ? '0 4px 16px rgba(6,182,212,0.15)' : 'none',
                transform: isSelected ? 'scale(1.01)' : 'scale(1)',
                transition: 'all 0.2s ease',
              }}
              onMouseEnter={e => { if (!isSelected) { e.currentTarget.style.background = 'rgba(99,102,241,0.08)'; e.currentTarget.style.borderColor = 'rgba(99,102,241,0.25)'; } }}
              onMouseLeave={e => { if (!isSelected) { e.currentTarget.style.background = 'rgba(13,19,38,0.7)'; e.currentTarget.style.borderColor = 'rgba(99,102,241,0.12)'; } }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                {/* Avatar */}
                <div style={{
                  width: 32, height: 32, borderRadius: 10, flexShrink: 0,
                  background: grad, display: 'flex', alignItems: 'center',
                  justifyContent: 'center', fontSize: 13, fontWeight: 800, color: '#fff',
                  boxShadow: isSelected ? '0 0 10px rgba(6,182,212,0.4)' : 'none',
                }}>
                  {c.id}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ fontSize: 12, fontWeight: 700, color: isSelected ? '#22d3ee' : '#e2e8f0', lineHeight: 1.2, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {c.name}
                  </p>
                  <p style={{ fontSize: 10, color: '#64748b', marginTop: 1 }}>{c.phone}</p>
                </div>
                {isSelected && <ChevronRight size={12} color="#06b6d4" style={{ flexShrink: 0 }} />}
              </div>

              {/* Credit bar */}
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                  <span style={{ fontSize: 10, color: '#475569', fontWeight: 500 }}>Credit</span>
                  <span style={{ fontSize: 10, fontWeight: 700, color }}>{pct}%</span>
                </div>
                <div style={{ height: 3, borderRadius: 3, background: 'rgba(30,41,59,0.9)', overflow: 'hidden' }}>
                  <div style={{
                    height: '100%', borderRadius: 3,
                    width: `${pct}%`,
                    background: pct >= 80
                      ? 'linear-gradient(90deg, #ef4444, #fca5a5)'
                      : pct >= 50
                        ? 'linear-gradient(90deg, #f59e0b, #fcd34d)'
                        : 'linear-gradient(90deg, #10b981, #34d399)',
                    transition: 'width 0.5s ease',
                  }} />
                </div>
                {c.pendingDue > 0 && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginTop: 5 }}>
                    <CreditCard size={9} color="#f59e0b" />
                    <span style={{ fontSize: 10, color: '#f59e0b', fontWeight: 600 }}>
                      ₹{c.pendingDue.toLocaleString('en-IN')} due
                    </span>
                  </div>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default CustomerPanel;
