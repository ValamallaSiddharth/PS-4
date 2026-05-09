import React from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';
import { Wallet, Smartphone, CreditCard, ShoppingBag } from 'lucide-react';
import { paymentData } from '../data/mockData';

const icons = { Cash: Wallet, UPI: Smartphone, Card: CreditCard, Credit: ShoppingBag };

const DarkTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  const d = payload[0];
  return (
    <div className="rounded-xl p-3 text-xs" style={{ background: 'rgba(10,15,30,0.95)', border: `1px solid ${d.payload.color}50` }}>
      <p style={{ color: d.payload.color }} className="font-bold mb-1">{d.name}</p>
      <p className="text-white font-semibold">{d.value}% share</p>
      <p className="text-slate-400">₹{d.payload.amount.toLocaleString('en-IN')}</p>
    </div>
  );
};

const RADIAN = Math.PI / 180;
const renderLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }) => {
  if (percent < 0.07) return null;
  const r = innerRadius + (outerRadius - innerRadius) * 0.5;
  return (
    <text x={cx + r * Math.cos(-midAngle * RADIAN)} y={cy + r * Math.sin(-midAngle * RADIAN)}
      fill="white" textAnchor="middle" dominantBaseline="central" fontSize={11} fontWeight={700}>
      {`${(percent * 100).toFixed(0)}%`}
    </text>
  );
};

const PaymentAnalytics = () => {
  const total = paymentData.reduce((s, d) => s + d.amount, 0);

  return (
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
      {/* Donut Chart */}
      <div className="rounded-2xl p-5" style={{ background: 'rgba(15,22,40,0.85)', border: '1px solid rgba(99,102,241,0.18)', boxShadow: '0 8px 32px rgba(0,0,0,0.3)' }}>
        <div className="mb-4">
          <h3 className="text-sm font-semibold text-white">Payment Methods</h3>
          <p className="text-xs text-slate-500 mt-0.5">Sales share by payment type</p>
        </div>
        <ResponsiveContainer width="100%" height={180}>
          <PieChart>
            <Pie data={paymentData} cx="50%" cy="50%" innerRadius={50} outerRadius={80}
              paddingAngle={3} dataKey="value" labelLine={false} label={renderLabel}>
              {paymentData.map((e, i) => <Cell key={i} fill={e.color} stroke="transparent" />)}
            </Pie>
            <Tooltip content={<DarkTooltip />} />
          </PieChart>
        </ResponsiveContainer>
        <div className="grid grid-cols-2 gap-2 mt-2">
          {paymentData.map(d => (
            <div key={d.name} className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full" style={{ background: d.color }} />
              <span className="text-xs text-slate-400">{d.name} ({d.value}%)</span>
            </div>
          ))}
        </div>
      </div>

      {/* Payment Stat Cards */}
      <div className="xl:col-span-2 grid grid-cols-2 gap-4">
        {paymentData.map(d => {
          const Icon = icons[d.name] || Wallet;
          return (
            <div key={d.name} className="rounded-2xl p-5 relative overflow-hidden transition-all duration-300"
              style={{ background: 'rgba(15,22,40,0.85)', border: '1px solid rgba(99,102,241,0.18)', boxShadow: '0 8px 32px rgba(0,0,0,0.3)' }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px)'; }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; }}
            >
              <div className="absolute -top-6 -right-6 w-24 h-24 rounded-full pointer-events-none"
                style={{ background: d.color, filter: 'blur(24px)', opacity: 0.15 }} />
              <div className="flex items-center justify-between mb-3 relative z-10">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: `${d.color}20`, border: `1px solid ${d.color}40` }}>
                  <Icon size={18} style={{ color: d.color }} />
                </div>
                <span className="text-xs font-bold px-2 py-0.5 rounded-full" style={{ background: `${d.color}20`, color: d.color }}>
                  {d.value}%
                </span>
              </div>
              <p className="text-xs text-slate-400 mb-1 relative z-10">{d.name} Sales</p>
              <p className="text-xl font-extrabold text-white relative z-10">₹{d.amount.toLocaleString('en-IN')}</p>
              <div className="mt-2 h-1 rounded-full relative z-10" style={{ background: 'rgba(51,65,85,0.6)' }}>
                <div className="h-full rounded-full" style={{ width: `${d.value}%`, background: d.color }} />
              </div>
              <p className="text-xs text-slate-500 mt-1 relative z-10">
                {((d.amount / total) * 100).toFixed(1)}% of ₹{total.toLocaleString('en-IN')} total
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default PaymentAnalytics;
