import React, { useState } from 'react';
import {
  TrendingUp, Star, AlertTriangle, Users, Package,
  Sparkles, ArrowUpRight, ArrowDownRight, BarChart2,
  Zap, Eye, ChevronRight
} from 'lucide-react';
import { insightsData } from '../data/mockData';

/* ── Icon + colour config ───────────────────────────────────────────────── */
const ICON_MAP = { TrendingUp, Star, AlertTriangle, Users, Package };

const THEME = {
  cyan:   {
    iconBg:  'linear-gradient(135deg,#06b6d4,#0284c7)',
    glowClr: 'rgba(6,182,212,0.18)',
    border:  'rgba(6,182,212,0.25)',
    hoverBorder: 'rgba(6,182,212,0.55)',
    badgeBg: 'rgba(6,182,212,0.15)', badgeText: '#22d3ee',
    badgeBorder: 'rgba(6,182,212,0.3)',
    pill: '#0e7490', pillText: '#cffafe',
    sparkColor: '#22d3ee',
  },
  purple: {
    iconBg:  'linear-gradient(135deg,#8b5cf6,#6d28d9)',
    glowClr: 'rgba(139,92,246,0.18)',
    border:  'rgba(139,92,246,0.25)',
    hoverBorder: 'rgba(139,92,246,0.55)',
    badgeBg: 'rgba(139,92,246,0.15)', badgeText: '#c084fc',
    badgeBorder: 'rgba(139,92,246,0.3)',
    pill: '#5b21b6', pillText: '#ede9fe',
    sparkColor: '#c084fc',
  },
  amber:  {
    iconBg:  'linear-gradient(135deg,#f59e0b,#d97706)',
    glowClr: 'rgba(245,158,11,0.18)',
    border:  'rgba(245,158,11,0.25)',
    hoverBorder: 'rgba(245,158,11,0.55)',
    badgeBg: 'rgba(245,158,11,0.15)', badgeText: '#fcd34d',
    badgeBorder: 'rgba(245,158,11,0.3)',
    pill: '#92400e', pillText: '#fef3c7',
    sparkColor: '#fcd34d',
  },
  green:  {
    iconBg:  'linear-gradient(135deg,#10b981,#059669)',
    glowClr: 'rgba(16,185,129,0.18)',
    border:  'rgba(16,185,129,0.25)',
    hoverBorder: 'rgba(16,185,129,0.55)',
    badgeBg: 'rgba(16,185,129,0.15)', badgeText: '#34d399',
    badgeBorder: 'rgba(16,185,129,0.3)',
    pill: '#065f46', pillText: '#d1fae5',
    sparkColor: '#34d399',
  },
  blue:   {
    iconBg:  'linear-gradient(135deg,#3b82f6,#1d4ed8)',
    glowClr: 'rgba(59,130,246,0.18)',
    border:  'rgba(59,130,246,0.25)',
    hoverBorder: 'rgba(59,130,246,0.55)',
    badgeBg: 'rgba(59,130,246,0.15)', badgeText: '#93c5fd',
    badgeBorder: 'rgba(59,130,246,0.3)',
    pill: '#1e3a8a', pillText: '#dbeafe',
    sparkColor: '#93c5fd',
  },
};

/* ── Tiny sparkline bars (decorative) ─────────────────────────────────── */
const MiniSpark = ({ color }) => {
  const heights = [40, 65, 45, 80, 55, 90, 70];
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 2, height: 20, opacity: 0.5 }}>
      {heights.map((h, i) => (
        <div key={i} style={{
          width: 3, borderRadius: 2,
          height: `${h}%`,
          background: color,
          transition: `height 0.4s ease ${i * 50}ms`,
        }} />
      ))}
    </div>
  );
};

/* ── Single insight card ────────────────────────────────────────────────── */
const InsightCard = ({ item, index }) => {
  const [hovered, setHovered] = useState(false);
  const Icon = ICON_MAP[item.icon] || TrendingUp;
  const t = THEME[item.color] || THEME.cyan;
  const isAlert = item.badge === 'Action Required' || item.badge === 'Alert';

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: 'relative',
        padding: '18px 20px',
        borderRadius: 16,
        background: hovered
          ? `linear-gradient(135deg, ${t.glowClr}, rgba(10,16,32,0.95))`
          : 'rgba(10,16,32,0.7)',
        border: `1px solid ${hovered ? t.hoverBorder : t.border}`,
        boxShadow: hovered
          ? `0 12px 32px rgba(0,0,0,0.5), 0 0 0 1px ${t.border}, inset 0 1px 0 rgba(255,255,255,0.05)`
          : '0 2px 12px rgba(0,0,0,0.3)',
        transform: hovered ? 'translateY(-3px) scale(1.01)' : 'translateY(0) scale(1)',
        transition: 'all 0.25s cubic-bezier(0.34, 1.2, 0.64, 1)',
        cursor: 'default',
        overflow: 'hidden',
        animationDelay: `${index * 80}ms`,
      }}
    >
      {/* Background corner glow */}
      <div style={{
        position: 'absolute', top: -20, right: -20,
        width: 80, height: 80, borderRadius: '50%',
        background: t.glowClr, filter: 'blur(20px)',
        opacity: hovered ? 0.8 : 0.3,
        transition: 'opacity 0.3s',
        pointerEvents: 'none',
      }} />

      {/* Subtle top shimmer line */}
      <div style={{
        position: 'absolute', top: 0, left: '15%', right: '15%', height: 1,
        background: `linear-gradient(90deg, transparent, ${t.sparkColor}60, transparent)`,
        opacity: hovered ? 1 : 0,
        transition: 'opacity 0.3s',
      }} />

      {/* Row 1: Icon + Badge + Arrow */}
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 14, marginBottom: 12 }}>
        {/* Icon bubble */}
        <div style={{
          width: 40, height: 40, borderRadius: 12, flexShrink: 0,
          background: t.iconBg,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: `0 4px 14px ${t.glowClr}`,
          transform: hovered ? 'scale(1.08)' : 'scale(1)',
          transition: 'transform 0.2s',
        }}>
          <Icon size={18} color="#fff" />
        </div>

        {/* Badge pill */}
        <div style={{ flex: 1, paddingTop: 2 }}>
          <span style={{
            display: 'inline-flex', alignItems: 'center', gap: 5,
            padding: '3px 10px', borderRadius: 20,
            fontSize: 10, fontWeight: 800, letterSpacing: '0.06em',
            background: t.badgeBg, color: t.badgeText,
            border: `1px solid ${t.badgeBorder}`,
            textTransform: 'uppercase',
          }}>
            {isAlert && <span style={{ width: 5, height: 5, borderRadius: '50%', background: t.badgeText, display: 'inline-block' }} />}
            {item.badge}
          </span>
        </div>

        {/* Arrow */}
        <ArrowUpRight size={14} color={t.sparkColor}
          style={{ opacity: hovered ? 1 : 0.3, transition: 'opacity 0.2s', flexShrink: 0, marginTop: 2 }} />
      </div>

      {/* Row 2: Title */}
      <h4 style={{
        fontSize: 14, fontWeight: 700, color: '#f1f5f9',
        lineHeight: 1.35, marginBottom: 7,
        letterSpacing: '-0.01em',
      }}>
        {item.title}
      </h4>

      {/* Row 3: Description */}
      <p style={{
        fontSize: 11.5, color: '#64748b', lineHeight: 1.55,
        marginBottom: 14,
      }}>
        {item.desc}
      </p>

      {/* Row 4: Sparkline + CTA */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <MiniSpark color={t.sparkColor} />
        <button style={{
          display: 'flex', alignItems: 'center', gap: 4,
          padding: '4px 10px', borderRadius: 8, border: 'none',
          background: t.badgeBg, color: t.badgeText,
          fontSize: 10, fontWeight: 700, cursor: 'pointer',
          opacity: hovered ? 1 : 0,
          transform: hovered ? 'translateX(0)' : 'translateX(6px)',
          transition: 'all 0.25s ease',
        }}>
          View <ChevronRight size={10} />
        </button>
      </div>
    </div>
  );
};

/* ── Main panel ─────────────────────────────────────────────────────────── */
const InsightsPanel = () => (
  <div>
    {/* Section header */}
    <div style={{
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      marginBottom: 20,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        {/* AI badge */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: 7,
          padding: '6px 14px 6px 10px', borderRadius: 30,
          background: 'linear-gradient(135deg, rgba(6,182,212,0.12), rgba(139,92,246,0.12))',
          border: '1px solid rgba(139,92,246,0.3)',
        }}>
          <div style={{
            width: 22, height: 22, borderRadius: 8,
            background: 'linear-gradient(135deg,#06b6d4,#8b5cf6)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <Sparkles size={12} color="#fff" />
          </div>
          <span style={{ fontSize: 12, fontWeight: 700, color: '#c084fc' }}>AI-Powered</span>
        </div>

        <div>
          <h2 style={{ fontSize: 16, fontWeight: 800, color: '#f1f5f9', lineHeight: 1 }}>
            Smart Insights
          </h2>
          <p style={{ fontSize: 11, color: '#475569', marginTop: 3 }}>
            Business intelligence updated in real-time
          </p>
        </div>
      </div>

      {/* Live indicator */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: 6,
        padding: '5px 12px', borderRadius: 20,
        background: 'rgba(16,185,129,0.08)',
        border: '1px solid rgba(16,185,129,0.25)',
      }}>
        <div style={{
          width: 6, height: 6, borderRadius: '50%', background: '#10b981',
          boxShadow: '0 0 0 3px rgba(16,185,129,0.2)',
          animation: 'pulse 2s ease-in-out infinite',
        }} />
        <span style={{ fontSize: 11, fontWeight: 700, color: '#10b981' }}>Live</span>
      </div>
    </div>

    {/* Cards grid */}
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
      gap: 14,
    }}>
      {insightsData.map((item, i) => (
        <InsightCard key={item.id} item={item} index={i} />
      ))}
    </div>

    <style>{`
      @keyframes pulse {
        0%, 100% { box-shadow: 0 0 0 3px rgba(16,185,129,0.2); }
        50%       { box-shadow: 0 0 0 6px rgba(16,185,129,0.05); }
      }
    `}</style>
  </div>
);

export default InsightsPanel;
