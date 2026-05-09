import React from 'react';
import {
  IndianRupee,
  ShoppingCart,
  Users,
  CreditCard,
  TrendingUp,
  TrendingDown,
} from 'lucide-react';

const iconMap = {
  IndianRupee,
  ShoppingCart,
  Users,
  CreditCard,
};

const StatCard = ({ title, value, change, trend, icon, gradient, glowColor, period, delay = 0 }) => {
  const Icon = iconMap[icon] || IndianRupee;
  const isUp = trend === 'up';

  return (
    <div
      className="glass-card rounded-2xl p-5 card-hover fade-in-up relative overflow-hidden cursor-pointer"
      style={{
        animationDelay: `${delay}ms`,
        boxShadow: `0 8px 32px rgba(0,0,0,0.3), 0 0 0 1px rgba(99,102,241,0.15)`,
      }}
    >
      {/* Subtle glow blob */}
      <div
        className="absolute -top-8 -right-8 w-32 h-32 rounded-full opacity-20 blur-2xl pointer-events-none"
        style={{ background: glowColor }}
      />

      {/* Top row */}
      <div className="flex items-start justify-between mb-4 relative z-10">
        <div>
          <p className="text-xs font-medium text-slate-400 uppercase tracking-wider mb-1">{title}</p>
          <p className="text-2xl font-bold text-white">{value}</p>
        </div>
        <div
          className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
          style={{ background: `linear-gradient(135deg, var(--from), var(--to))`, backgroundImage: `linear-gradient(135deg, ${gradient.split(' ').slice(-2, -1)[0]?.replace('to-', '').replace('cyan-500', '#06b6d4').replace('violet-500', '#8b5cf6').replace('emerald-400', '#34d399').replace('amber-400', '#fbbf24')}, ${gradient.split(' ').slice(-1)[0]?.replace('blue-600', '#2563eb').replace('purple-700', '#7c3aed').replace('teal-600', '#0d9488').replace('orange-600', '#ea580c')})` }}
        >
          <Icon size={20} className="text-white" />
        </div>
      </div>

      {/* Bottom: trend */}
      <div className="flex items-center gap-2 relative z-10">
        <div
          className={`flex items-center gap-1 px-2 py-0.5 rounded-lg text-xs font-semibold ${
            isUp ? 'bg-emerald-500/15 text-emerald-400' : 'bg-rose-500/15 text-rose-400'
          }`}
        >
          {isUp ? <TrendingUp size={11} /> : <TrendingDown size={11} />}
          {change}
        </div>
        <p className="text-xs text-slate-500">{period}</p>
      </div>

      {/* Bottom gradient line */}
      <div
        className="absolute bottom-0 left-0 right-0 h-0.5 opacity-60"
        style={{ backgroundImage: `linear-gradient(90deg, transparent, ${glowColor}, transparent)` }}
      />
    </div>
  );
};

export default StatCard;
