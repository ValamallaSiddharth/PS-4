import React, { useState } from 'react';
import {
  AlertTriangle, AlertOctagon, AlertCircle,
  PackageX, RefreshCw, TrendingDown, ShieldAlert
} from 'lucide-react';

/* ── Severity config ─────────────────────────────────────────────────────── */
const SEV = {
  oos: {
    label: 'Out of Stock',
    icon: PackageX,
    color: '#94a3b8',
    glow:  'rgba(100,116,139,0.2)',
    border: 'rgba(100,116,139,0.2)',
    hoverBorder: 'rgba(100,116,139,0.5)',
    bg: 'rgba(15,23,42,0.6)',
    barBg: 'rgba(100,116,139,0.3)',
    barFill: '#64748b',
    badgeBg: 'rgba(100,116,139,0.15)',
    badgeText: '#94a3b8',
    btnBg: 'rgba(100,116,139,0.15)',
    btnText: '#94a3b8',
    iconBg: 'linear-gradient(135deg,#475569,#334155)',
    pulse: false,
  },
  critical: {
    label: 'Critical',
    icon: AlertOctagon,
    color: '#ef4444',
    glow:  'rgba(239,68,68,0.2)',
    border: 'rgba(239,68,68,0.25)',
    hoverBorder: 'rgba(239,68,68,0.6)',
    bg: 'rgba(15,23,42,0.7)',
    barBg: 'rgba(239,68,68,0.12)',
    barFill: '#ef4444',
    badgeBg: 'rgba(239,68,68,0.15)',
    badgeText: '#fca5a5',
    btnBg: 'rgba(239,68,68,0.12)',
    btnText: '#fca5a5',
    iconBg: 'linear-gradient(135deg,#ef4444,#b91c1c)',
    pulse: true,
  },
  low: {
    label: 'Low Stock',
    icon: AlertTriangle,
    color: '#f59e0b',
    glow:  'rgba(245,158,11,0.18)',
    border: 'rgba(245,158,11,0.22)',
    hoverBorder: 'rgba(245,158,11,0.55)',
    bg: 'rgba(15,23,42,0.7)',
    barBg: 'rgba(245,158,11,0.12)',
    barFill: '#f59e0b',
    badgeBg: 'rgba(245,158,11,0.15)',
    badgeText: '#fcd34d',
    btnBg: 'rgba(245,158,11,0.1)',
    btnText: '#fcd34d',
    iconBg: 'linear-gradient(135deg,#f59e0b,#b45309)',
    pulse: false,
  },
};

/* ── Single alert card ───────────────────────────────────────────────────── */
const AlertCard = ({ product, type }) => {
  const [hovered, setHovered] = useState(false);
  const [restocked, setRestocked] = useState(false);
  const s = SEV[type];
  const SevIcon = s.icon;
  const pct = Math.min(100, Math.round((product.stock / product.maxStock) * 100));

  const handleRestock = (e) => {
    e.stopPropagation();
    setRestocked(true);
    setTimeout(() => setRestocked(false), 2000);
  };

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: 'relative', overflow: 'hidden',
        padding: '16px',
        borderRadius: 16,
        background: hovered
          ? `linear-gradient(135deg, ${s.glow}, ${s.bg})`
          : s.bg,
        border: `1px solid ${hovered ? s.hoverBorder : s.border}`,
        boxShadow: hovered
          ? `0 12px 28px rgba(0,0,0,0.45), 0 0 0 1px ${s.border}`
          : '0 2px 10px rgba(0,0,0,0.3)',
        transform: hovered ? 'translateY(-4px)' : 'translateY(0)',
        transition: 'all 0.22s cubic-bezier(0.34,1.2,0.64,1)',
        cursor: 'default',
      }}
    >
      {/* Pulse ring for critical */}
      {s.pulse && (
        <div style={{
          position: 'absolute', top: 12, right: 12,
          width: 8, height: 8, borderRadius: '50%',
          background: s.color,
          boxShadow: `0 0 0 3px ${s.glow}`,
          animation: 'alertPulse 1.8s ease-in-out infinite',
        }} />
      )}

      {/* Corner glow */}
      <div style={{
        position: 'absolute', top: -16, left: -16,
        width: 60, height: 60, borderRadius: '50%',
        background: s.glow, filter: 'blur(16px)',
        opacity: hovered ? 0.9 : 0.4, transition: 'opacity 0.3s',
        pointerEvents: 'none',
      }} />

      {/* Row 1: Emoji + name + severity badge */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
        {/* Emoji icon box */}
        <div style={{
          width: 42, height: 42, borderRadius: 12, flexShrink: 0,
          background: s.iconBg,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 20,
          boxShadow: `0 4px 12px ${s.glow}`,
          transform: hovered ? 'scale(1.08)' : 'scale(1)',
          transition: 'transform 0.2s',
        }}>
          {product.emoji}
        </div>

        <div style={{ flex: 1, minWidth: 0 }}>
          <p style={{ fontSize: 13, fontWeight: 700, color: '#f1f5f9', lineHeight: 1.2, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            {product.name}
          </p>
          <p style={{ fontSize: 10, color: '#475569', marginTop: 2 }}>{product.category}</p>
        </div>

        {/* Severity badge */}
        <span style={{
          padding: '3px 9px', borderRadius: 20, flexShrink: 0,
          fontSize: 9, fontWeight: 900, letterSpacing: '0.07em',
          background: s.badgeBg, color: s.badgeText,
          border: `1px solid ${s.border}`,
          textTransform: 'uppercase',
        }}>
          {s.label}
        </span>
      </div>

      {/* Row 2: Stock count */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
          <TrendingDown size={11} color={s.color} />
          <span style={{ fontSize: 11, color: '#64748b' }}>Remaining stock</span>
        </div>
        <span style={{ fontSize: 13, fontWeight: 800, color: s.color }}>
          {product.stock > 0 ? `${product.stock} ${product.unit}` : 'None'}
        </span>
      </div>

      {/* Row 3: Stock progress bar */}
      <div style={{ marginBottom: 14 }}>
        <div style={{
          height: 5, borderRadius: 10, overflow: 'hidden',
          background: 'rgba(255,255,255,0.05)',
          boxShadow: 'inset 0 1px 3px rgba(0,0,0,0.4)',
        }}>
          <div style={{
            height: '100%', borderRadius: 10,
            width: `${pct}%`,
            background: type === 'critical'
              ? 'linear-gradient(90deg, #7f1d1d, #ef4444)'
              : type === 'low'
                ? 'linear-gradient(90deg, #78350f, #f59e0b)'
                : '#475569',
            boxShadow: `0 0 8px ${s.color}60`,
            transition: 'width 0.6s ease',
          }} />
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 4 }}>
          <span style={{ fontSize: 9, color: '#334155' }}>0</span>
          <span style={{ fontSize: 9, color: s.color, fontWeight: 600 }}>{pct}% capacity</span>
          <span style={{ fontSize: 9, color: '#334155' }}>{product.maxStock} {product.unit}</span>
        </div>
      </div>

      {/* Row 4: Restock button */}
      <button
        onClick={handleRestock}
        style={{
          width: '100%', padding: '8px', borderRadius: 10, border: 'none',
          cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
          fontSize: 11, fontWeight: 700,
          background: restocked ? 'rgba(16,185,129,0.15)' : s.btnBg,
          color: restocked ? '#34d399' : s.btnText,
          border: restocked ? '1px solid rgba(16,185,129,0.3)' : `1px solid ${s.border}`,
          transition: 'all 0.2s ease',
        }}
        onMouseEnter={e => !restocked && (e.currentTarget.style.filter = 'brightness(1.2)')}
        onMouseLeave={e => (e.currentTarget.style.filter = 'none')}
      >
        <RefreshCw size={11} style={{ animation: restocked ? 'spin 0.5s linear' : 'none' }} />
        {restocked ? '✓ Restock Noted' : 'Restock Now'}
      </button>
    </div>
  );
};

/* ── Summary stat pill ───────────────────────────────────────────────────── */
const StatPill = ({ count, label, color, bg, border }) => (
  <div style={{
    display: 'flex', alignItems: 'center', gap: 6,
    padding: '5px 12px', borderRadius: 20,
    background: bg, border: `1px solid ${border}`,
  }}>
    <div style={{ width: 6, height: 6, borderRadius: '50%', background: color }} />
    <span style={{ fontSize: 11, fontWeight: 700, color }}>
      {count} {label}
    </span>
  </div>
);

/* ── Main component ─────────────────────────────────────────────────────── */
const LowStockAlerts = ({ products }) => {
  const oos      = products.filter(p => p.stock === 0);
  const critical = products.filter(p => p.stock > 0 && p.stock < 10);
  const low      = products.filter(p => p.stock > 0 && p.stock >= 10 && (p.stock / p.maxStock) < 0.25);
  const total    = oos.length + critical.length + low.length;

  if (total === 0) return null;

  return (
    <div>
      {/* Section header */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 20, flexWrap: 'wrap', gap: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          {/* Icon */}
          <div style={{
            width: 40, height: 40, borderRadius: 12, flexShrink: 0,
            background: 'linear-gradient(135deg,#ef4444,#b91c1c)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 4px 16px rgba(239,68,68,0.4)',
            animation: 'alertPulse 2.5s ease-in-out infinite',
          }}>
            <ShieldAlert size={20} color="#fff" />
          </div>
          <div>
            <h2 style={{ fontSize: 16, fontWeight: 800, color: '#f1f5f9', lineHeight: 1 }}>
              Inventory Alerts
            </h2>
            <p style={{ fontSize: 11, color: '#475569', marginTop: 3 }}>
              {total} item{total > 1 ? 's' : ''} require immediate attention
            </p>
          </div>
        </div>

        {/* Summary pills */}
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {oos.length > 0 && (
            <StatPill count={oos.length} label="Out of Stock"
              color="#94a3b8" bg="rgba(100,116,139,0.1)" border="rgba(100,116,139,0.25)" />
          )}
          {critical.length > 0 && (
            <StatPill count={critical.length} label="Critical"
              color="#ef4444" bg="rgba(239,68,68,0.1)" border="rgba(239,68,68,0.25)" />
          )}
          {low.length > 0 && (
            <StatPill count={low.length} label="Low Stock"
              color="#f59e0b" bg="rgba(245,158,11,0.1)" border="rgba(245,158,11,0.25)" />
          )}
        </div>
      </div>

      {/* Alert cards grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
        gap: 14,
      }}>
        {critical.map(p => <AlertCard key={p.id} product={p} type="critical" />)}
        {low.map(p =>      <AlertCard key={p.id} product={p} type="low"      />)}
        {oos.map(p =>      <AlertCard key={p.id} product={p} type="oos"      />)}
      </div>

      <style>{`
        @keyframes alertPulse {
          0%, 100% { box-shadow: 0 4px 16px rgba(239,68,68,0.4); }
          50%       { box-shadow: 0 4px 24px rgba(239,68,68,0.7); }
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default LowStockAlerts;
