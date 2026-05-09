import React from 'react';
import {
  TrendingUp, Star, AlertTriangle, Users, Package, Zap,
} from 'lucide-react';
import { insights } from '../data/mockData';

const iconMap = {
  TrendingUp,
  Star,
  AlertTriangle,
  Users,
  Package,
};

const colorMap = {
  cyan: {
    icon: 'text-cyan-400',
    dot: '#06b6d4',
    badge: 'bg-cyan-500/15 text-cyan-400 border-cyan-500/25',
  },
  purple: {
    icon: 'text-purple-400',
    dot: '#8b5cf6',
    badge: 'bg-purple-500/15 text-purple-400 border-purple-500/25',
  },
  amber: {
    icon: 'text-amber-400',
    dot: '#f59e0b',
    badge: 'bg-amber-500/15 text-amber-400 border-amber-500/25',
  },
  green: {
    icon: 'text-emerald-400',
    dot: '#10b981',
    badge: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/25',
  },
  blue: {
    icon: 'text-blue-400',
    dot: '#3b82f6',
    badge: 'bg-blue-500/15 text-blue-400 border-blue-500/25',
  },
};

const InsightsPanel = () => {
  return (
    <div className="glass-card rounded-2xl p-5" style={{ boxShadow: '0 8px 32px rgba(0,0,0,0.3)' }}>
      {/* Header */}
      <div className="flex items-center gap-2.5 mb-5">
        <div
          className="w-8 h-8 rounded-lg flex items-center justify-center"
          style={{ background: 'linear-gradient(135deg, #06b6d4, #8b5cf6)' }}
        >
          <Zap size={15} className="text-white" />
        </div>
        <div>
          <h3 className="text-sm font-semibold text-white">Smart Insights</h3>
          <p className="text-xs text-slate-500">AI-powered business intelligence</p>
        </div>
        <span
          className="ml-auto px-2 py-0.5 rounded-full text-xs font-medium border"
          style={{
            background: 'rgba(6,182,212,0.1)',
            color: '#06b6d4',
            borderColor: 'rgba(6,182,212,0.25)',
          }}
        >
          Live
        </span>
      </div>

      {/* Insights List */}
      <div className="space-y-3">
        {insights.map((item) => {
          const Icon = iconMap[item.icon] || TrendingUp;
          const colors = colorMap[item.color] || colorMap.cyan;

          return (
            <div key={item.id} className="insight-card flex items-start gap-3">
              <div className="mt-0.5 flex-shrink-0">
                <Icon size={16} className={colors.icon} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap mb-0.5">
                  <p className="text-sm font-medium text-white leading-tight">{item.title}</p>
                  <span className={`px-2 py-0.5 rounded-full text-xs font-semibold border flex-shrink-0 ${colors.badge}`}>
                    {item.badge}
                  </span>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">{item.description}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default InsightsPanel;
