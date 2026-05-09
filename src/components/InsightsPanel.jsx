import React, { useState } from 'react';
import {
  TrendingUp, TrendingDown, Star, AlertTriangle, Users, Package,
  Sparkles, ArrowUpRight, ArrowDownRight, BarChart2, Zap, ChevronRight,
} from 'lucide-react';
import { insightsData } from '../data/mockData';

/* ── Icon map ────────────────────────────────────────────────────────────── */
const ICON_MAP = { TrendingUp, Star, AlertTriangle, Users, Package, BarChart2 };

/* ── Color themes ────────────────────────────────────────────────────────── */
const THEME = {
  cyan: {
    iconBg:       'linear-gradient(135deg,#06b6d4,#0284c7)',
    glow:         'rgba(6,182,212,0.22)',
    border:       'rgba(6,182,212,0.22)',
    hoverBorder:  'rgba(6,182,212,0.6)',
    badgeBg:      'rgba(6,182,212,0.12)',
    badgeText:    '#22d3ee',
    badgeBorder:  'rgba(6,182,212,0.3)',
    sparkColor:   '#22d3ee',
    metricColor:  '#67e8f9',
    stripeBg:     'rgba(6,182,212,0.06)',
  },
  purple: {
    iconBg:       'linear-gradient(135deg,#8b5cf6,#6d28d9)',
    glow:         'rgba(139,92,246,0.22)',
    border:       'rgba(139,92,246,0.22)',
    hoverBorder:  'rgba(139,92,246,0.6)',
    badgeBg:      'rgba(139,92,246,0.12)',
    badgeText:    '#c084fc',
    badgeBorder:  'rgba(139,92,246,0.3)',
    sparkColor:   '#c084fc',
    metricColor:  '#d8b4fe',
    stripeBg:     'rgba(139,92,246,0.06)',
  },
  amber: {
    iconBg:       'linear-gradient(135deg,#f59e0b,#d97706)',
    glow:         'rgba(245,158,11,0.22)',
    border:       'rgba(245,158,11,0.22)',
    hoverBorder:  'rgba(245,158,11,0.6)',
    badgeBg:      'rgba(245,158,11,0.12)',
    badgeText:    '#fcd34d',
    badgeBorder:  'rgba(245,158,11,0.3)',
    sparkColor:   '#fcd34d',
    metricColor:  '#fde68a',
    stripeBg:     'rgba(245,158,11,0.06)',
  },
  green: {
    iconBg:       'linear-gradient(135deg,#10b981,#059669)',
    glow:         'rgba(16,185,129,0.22)',
    border:       'rgba(16,185,129,0.22)',
    hoverBorder:  'rgba(16,185,129,0.6)',
    badgeBg:      'rgba(16,185,129,0.12)',
    badgeText:    '#34d399',
    badgeBorder:  'rgba(16,185,129,0.3)',
    sparkColor:   '#34d399',
    metricColor:  '#6ee7b7',
    stripeBg:     'rgba(16,185,129,0.06)',
  },
  blue: {
    iconBg:       'linear-gradient(135deg,#3b82f6,#1d4ed8)',
    glow:         'rgba(59,130,246,0.22)',
    border:       'rgba(59,130,246,0.22)',
    hoverBorder:  'rgba(59,130,246,0.6)',
    badgeBg:      'rgba(59,130,246,0.12)',
    badgeText:    '#93c5fd',
    badgeBorder:  'rgba(59,130,246,0.3)',
    sparkColor:   '#93c5fd',
    metricColor:  '#bfdbfe',
    stripeBg:     'rgba(59,130,246,0.06)',
  },
  rose: {
    iconBg:       'linear-gradient(135deg,#f43f5e,#be123c)',
    glow:         'rgba(244,63,94,0.22)',
    border:       'rgba(244,63,94,0.22)',
    hoverBorder:  'rgba(244,63,94,0.6)',
    badgeBg:      'rgba(244,63,94,0.12)',
    badgeText:    '#fb7185',
    badgeBorder:  'rgba(244,63,94,0.3)',
    sparkColor:   '#fb7185',
    metricColor:  '#fda4af',
    stripeBg:     'rgba(244,63,94,0.06)',
  },
};

/* ── Real sparkline from data values ─────────────────────────────────────── */
const MiniSpark = ({ values, color }) => {
  const max = Math.max(...values);
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 3, height: 28, opacity: 0.75 }}>
      {values.map((v, i) => (
        <div
          key={i}
          style={{
            flex: 1,
            borderRadius: 3,
            height: `${(v / max) * 100}%`,
            background: `linear-gradient(to top, ${color}90, ${color})`,
            transition: `height 0.5s ease ${i * 60}ms`,
          }}
        />
      ))}
    </div>
  );
};

/* ── Summary pill ────────────────────────────────────────────────────────── */
const SummaryPill = ({ label, value, color }) => (
  <div style={{
    display: 'flex', flexDirection: 'column', alignItems: 'center',
    padding: '10px 22px',
    borderRadius: 14,
    background: `${color}0f`,
    border: `1px solid ${color}30`,
    minWidth: 110,
  }}>
    <span style={{ fontSize: 18, fontWeight: 800, color, letterSpacing: '-0.02em' }}>{value}</span>
    <span style={{ fontSize: 10, color: '#64748b', fontWeight: 600, marginTop: 2, textTransform: 'uppercase', letterSpacing: '0.06em' }}>{label}</span>
  </div>
);

/* ── Single insight card ─────────────────────────────────────────────────── */
const InsightCard = ({ item, index }) => {
  const [hovered, setHovered] = useState(false);
  const Icon = ICON_MAP[item.icon] || TrendingUp;
  const t = THEME[item.color] || THEME.cyan;
  const isAlert = ['Action Required', 'Alert'].includes(item.badge);
  const TrendIcon = item.metricUp ? ArrowUpRight : ArrowDownRight;

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: 'relative',
        borderRadius: 18,
        background: hovered
          ? `linear-gradient(145deg, ${t.glow}, rgba(8,14,28,0.97))`
          : 'rgba(8,14,28,0.85)',
        border: `1px solid ${hovered ? t.hoverBorder : t.border}`,
        boxShadow: hovered
          ? `0 16px 40px rgba(0,0,0,0.55), 0 0 0 1px ${t.border}, inset 0 1px 0 rgba(255,255,255,0.06)`
          : '0 4px 14px rgba(0,0,0,0.35)',
        transform: hovered ? 'translateY(-5px) scale(1.015)' : 'translateY(0) scale(1)',
        transition: 'all 0.28s cubic-bezier(0.34,1.2,0.64,1)',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Top colour stripe */}
      <div style={{
        height: 3,
        background: t.iconBg,
        opacity: hovered ? 1 : 0.5,
        transition: 'opacity 0.3s',
      }} />

      {/* Corner glow blob */}
      <div style={{
        position: 'absolute', top: -30, right: -30,
        width: 100, height: 100, borderRadius: '50%',
        background: t.glow, filter: 'blur(28px)',
        opacity: hovered ? 0.9 : 0.3,
        transition: 'opacity 0.35s',
        pointerEvents: 'none',
      }} />

      {/* Shimmer line on hover */}
      <div style={{
        position: 'absolute', top: 3, left: '10%', right: '10%', height: 1,
        background: `linear-gradient(90deg,transparent,${t.sparkColor}70,transparent)`,
        opacity: hovered ? 1 : 0,
        transition: 'opacity 0.3s',
      }} />

      <div style={{ padding: '18px 20px 16px', flex: 1, display: 'flex', flexDirection: 'column', gap: 0 }}>

        {/* Row 1: Icon + Badge + Arrow */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
          {/* Icon bubble */}
          <div style={{
            width: 42, height: 42, borderRadius: 13, flexShrink: 0,
            background: t.iconBg,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: `0 4px 16px ${t.glow}`,
            transform: hovered ? 'scale(1.1) rotate(-4deg)' : 'scale(1) rotate(0deg)',
            transition: 'transform 0.25s cubic-bezier(0.34,1.4,0.64,1)',
          }}>
            <Icon size={19} color="#fff" />
          </div>

          {/* Badge */}
          <span style={{
            display: 'inline-flex', alignItems: 'center', gap: 5,
            padding: '3px 10px', borderRadius: 20,
            fontSize: 9.5, fontWeight: 800, letterSpacing: '0.07em',
            background: t.badgeBg, color: t.badgeText,
            border: `1px solid ${t.badgeBorder}`,
            textTransform: 'uppercase',
          }}>
            {isAlert && (
              <span style={{
                width: 5, height: 5, borderRadius: '50%',
                background: t.badgeText, display: 'inline-block',
                animation: 'alertPulse 1.5s ease-in-out infinite',
              }} />
            )}
            {item.badge}
          </span>

          {/* Arrow indicator */}
          <ArrowUpRight
            size={13} color={t.sparkColor}
            style={{ marginLeft: 'auto', opacity: hovered ? 1 : 0.25, transition: 'opacity 0.2s' }}
          />
        </div>

        {/* Row 2: Title */}
        <h4 style={{
          fontSize: 13.5, fontWeight: 700, color: '#f1f5f9',
          lineHeight: 1.38, marginBottom: 6, letterSpacing: '-0.01em',
        }}>
          {item.title}
        </h4>

        {/* Row 3: Description */}
        <p style={{
          fontSize: 11.5, color: '#475569', lineHeight: 1.6,
          marginBottom: 14, flex: 1,
        }}>
          {item.desc}
        </p>

        {/* Row 4: Metric chip + Sparkline */}
        <div style={{
          display: 'flex', alignItems: 'flex-end',
          justifyContent: 'space-between', gap: 12,
        }}>
          {/* Metric */}
          <div style={{
            padding: '8px 12px', borderRadius: 12,
            background: t.stripeBg,
            border: `1px solid ${t.badgeBorder}`,
          }}>
            <div style={{
              display: 'flex', alignItems: 'center', gap: 5,
              marginBottom: 1,
            }}>
              <TrendIcon size={13} color={item.metricUp ? '#34d399' : '#f87171'} />
              <span style={{
                fontSize: 16, fontWeight: 800,
                color: t.metricColor, letterSpacing: '-0.03em',
              }}>
                {item.metric}
              </span>
            </div>
            <span style={{ fontSize: 9.5, color: '#475569', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              {item.metricLabel}
            </span>
          </div>

          {/* Sparkline */}
          <div style={{ flex: 1, maxWidth: 90 }}>
            <MiniSpark values={item.sparkValues || [40,55,48,70,62,88,95]} color={t.sparkColor} />
          </div>
        </div>

        {/* Row 5: View CTA — slides in on hover */}
        <button style={{
          marginTop: 12,
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 5,
          padding: '7px 0', borderRadius: 10, border: 'none',
          background: t.badgeBg,
          color: t.badgeText,
          fontSize: 11, fontWeight: 700, cursor: 'pointer',
          opacity: hovered ? 1 : 0,
          maxHeight: hovered ? 36 : 0,
          overflow: 'hidden',
          transition: 'all 0.28s ease',
        }}>
          View Details <ChevronRight size={11} />
        </button>
      </div>
    </div>
  );
};

/* ── Main panel ──────────────────────────────────────────────────────────── */
const InsightsPanel = () => (
  <div>
    {/* ── Header ── */}
    <div style={{
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      flexWrap: 'wrap', gap: 12, marginBottom: 22,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
        {/* AI badge */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: 8,
          padding: '7px 16px 7px 10px', borderRadius: 30,
          background: 'linear-gradient(135deg,rgba(6,182,212,0.1),rgba(139,92,246,0.1))',
          border: '1px solid rgba(139,92,246,0.28)',
        }}>
          <div style={{
            width: 24, height: 24, borderRadius: 8,
            background: 'linear-gradient(135deg,#06b6d4,#8b5cf6)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 0 12px rgba(139,92,246,0.4)',
          }}>
            <Sparkles size={13} color="#fff" />
          </div>
          <span style={{ fontSize: 12, fontWeight: 800, color: '#c084fc', letterSpacing: '0.04em' }}>AI-Powered</span>
        </div>

        <div>
          <h2 style={{ fontSize: 18, fontWeight: 800, color: '#f1f5f9', lineHeight: 1, letterSpacing: '-0.02em' }}>
            Smart Insights
          </h2>
          <p style={{ fontSize: 11, color: '#475569', marginTop: 4 }}>
            Real-time business intelligence for your store
          </p>
        </div>
      </div>

      {/* Live indicator */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: 7,
        padding: '6px 14px', borderRadius: 20,
        background: 'rgba(16,185,129,0.08)',
        border: '1px solid rgba(16,185,129,0.25)',
      }}>
        <div style={{
          width: 7, height: 7, borderRadius: '50%', background: '#10b981',
          boxShadow: '0 0 0 3px rgba(16,185,129,0.2)',
          animation: 'livePulse 2s ease-in-out infinite',
        }} />
        <span style={{ fontSize: 11, fontWeight: 700, color: '#10b981' }}>Live</span>
      </div>
    </div>

    {/* ── Summary pills bar ── */}
    <div style={{
      display: 'flex', gap: 10, flexWrap: 'wrap',
      marginBottom: 22, padding: '14px 18px',
      borderRadius: 16,
      background: 'rgba(8,14,28,0.6)',
      border: '1px solid rgba(255,255,255,0.05)',
    }}>
      <SummaryPill label="Insights" value="6" color="#06b6d4" />
      <SummaryPill label="Alerts" value="2" color="#f59e0b" />
      <SummaryPill label="Top Seller" value="Rice" color="#8b5cf6" />
      <SummaryPill label="Peak Day" value="Fri" color="#3b82f6" />
      <SummaryPill label="Outstanding" value="₹22.7K" color="#f43f5e" />
    </div>

    {/* ── Cards — strict 3-col grid ── */}
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: 16,
    }}>
      {insightsData.map((item, i) => (
        <InsightCard key={item.id} item={item} index={i} />
      ))}
    </div>

    <style>{`
      @keyframes livePulse {
        0%,100% { box-shadow: 0 0 0 3px rgba(16,185,129,0.2); }
        50%      { box-shadow: 0 0 0 7px rgba(16,185,129,0.04); }
      }
      @keyframes alertPulse {
        0%,100% { opacity: 1; }
        50%      { opacity: 0.35; }
      }
    `}</style>
  </div>
);

export default InsightsPanel;
