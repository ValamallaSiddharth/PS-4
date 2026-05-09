import React from 'react';
import { TrendingUp, Star, AlertTriangle, Users, Package, Zap } from 'lucide-react';
import { insightsData } from '../data/mockData';

const iconMap = { TrendingUp, Star, AlertTriangle, Users, Package };
const colorMap = {
  cyan:   { icon: '#06b6d4', bg: 'rgba(6,182,212,0.08)',   border: 'rgba(6,182,212,0.2)',   badge: 'rgba(6,182,212,0.15)',   badgeText: '#06b6d4'  },
  purple: { icon: '#8b5cf6', bg: 'rgba(139,92,246,0.08)',  border: 'rgba(139,92,246,0.2)',  badge: 'rgba(139,92,246,0.15)', badgeText: '#8b5cf6'  },
  amber:  { icon: '#f59e0b', bg: 'rgba(245,158,11,0.08)',  border: 'rgba(245,158,11,0.2)',  badge: 'rgba(245,158,11,0.15)', badgeText: '#f59e0b'  },
  green:  { icon: '#10b981', bg: 'rgba(16,185,129,0.08)',  border: 'rgba(16,185,129,0.2)',  badge: 'rgba(16,185,129,0.15)', badgeText: '#10b981'  },
  blue:   { icon: '#3b82f6', bg: 'rgba(59,130,246,0.08)',  border: 'rgba(59,130,246,0.2)',  badge: 'rgba(59,130,246,0.15)', badgeText: '#3b82f6'  },
};

const InsightsPanel = () => (
  <div className="rounded-2xl overflow-hidden" style={{ background: 'rgba(15,22,40,0.85)', border: '1px solid rgba(99,102,241,0.18)', boxShadow: '0 8px 32px rgba(0,0,0,0.3)' }}>
    <div className="flex items-center gap-3 px-5 py-4 border-b" style={{ borderColor: 'rgba(99,102,241,0.15)', background: 'rgba(6,182,212,0.04)' }}>
      <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #06b6d4, #8b5cf6)' }}>
        <Zap size={15} className="text-white" />
      </div>
      <div>
        <h3 className="text-sm font-semibold text-white">Smart Insights</h3>
        <p className="text-xs text-slate-500">AI-powered business intelligence</p>
      </div>
      <div className="ml-auto flex items-center gap-1.5">
        <div className="w-2 h-2 rounded-full bg-green-400" style={{ boxShadow: '0 0 6px rgba(74,222,128,0.8)' }} />
        <span className="text-xs font-medium text-green-400">Live</span>
      </div>
    </div>

    <div className="p-4 space-y-3">
      {insightsData.map(item => {
        const Icon = iconMap[item.icon] || TrendingUp;
        const c = colorMap[item.color] || colorMap.cyan;
        return (
          <div key={item.id} className="flex items-start gap-3 p-3.5 rounded-xl transition-all duration-250 cursor-default"
            style={{ background: c.bg, border: `1px solid ${c.border}` }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'translateX(4px)'; e.currentTarget.style.boxShadow = `0 4px 16px ${c.border}`; }}
            onMouseLeave={e => { e.currentTarget.style.transform = 'translateX(0)'; e.currentTarget.style.boxShadow = 'none'; }}
          >
            <Icon size={16} style={{ color: c.icon, flexShrink: 0, marginTop: 2 }} />
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap mb-0.5">
                <p className="text-sm font-semibold text-white leading-tight">{item.title}</p>
                <span className="px-2 py-0.5 rounded-full text-xs font-bold flex-shrink-0"
                  style={{ background: c.badge, color: c.badgeText, border: `1px solid ${c.border}` }}>
                  {item.badge}
                </span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">{item.desc}</p>
            </div>
          </div>
        );
      })}
    </div>
  </div>
);

export default InsightsPanel;
