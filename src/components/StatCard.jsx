import React from 'react';
import { TrendingUp, TrendingDown, IndianRupee, ShoppingCart, Users, CreditCard } from 'lucide-react';

const iconMap = { IndianRupee, ShoppingCart, Users, CreditCard };

const StatCard = ({ title, value, change, trend, icon, gradient, glow, delay = 0 }) => {
  const Icon = iconMap[icon] || IndianRupee;
  const isUp = trend === 'up';
  const [from, to] = gradient.split(',');

  return (
    <div
      className="relative rounded-2xl p-5 overflow-hidden transition-all duration-300 cursor-default"
      style={{
        background: 'rgba(15,22,40,0.85)',
        border: '1px solid rgba(99,102,241,0.18)',
        boxShadow: `0 8px 32px rgba(0,0,0,0.3)`,
        animationDelay: `${delay}ms`,
      }}
      onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = `0 20px 40px rgba(0,0,0,0.4), 0 0 0 1px ${glow.replace('0.3', '0.5')}`; }}
      onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 8px 32px rgba(0,0,0,0.3)'; }}
    >
      {/* Glow blob */}
      <div className="absolute -top-8 -right-8 w-28 h-28 rounded-full pointer-events-none"
        style={{ background: glow, filter: 'blur(24px)', opacity: 0.6 }} />

      <div className="flex items-start justify-between mb-4 relative z-10">
        <div>
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">{title}</p>
          <p className="text-2xl font-extrabold text-white">{value}</p>
        </div>
        <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
          style={{ background: `linear-gradient(135deg, ${from}, ${to})` }}>
          <Icon size={20} className="text-white" />
        </div>
      </div>

      <div className="flex items-center gap-2 relative z-10">
        <div className={`flex items-center gap-1 px-2 py-0.5 rounded-lg text-xs font-bold ${isUp ? 'bg-emerald-500/15 text-emerald-400' : 'bg-rose-500/15 text-rose-400'}`}>
          {isUp ? <TrendingUp size={11} /> : <TrendingDown size={11} />}
          {change}
        </div>
        <p className="text-xs text-slate-500">vs last period</p>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-0.5 opacity-60"
        style={{ background: `linear-gradient(90deg, transparent, ${glow}, transparent)` }} />
    </div>
  );
};

export default StatCard;
