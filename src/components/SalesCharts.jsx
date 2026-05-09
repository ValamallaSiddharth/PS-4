import React from 'react';
import {
  BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, Legend, ResponsiveContainer,
} from 'recharts';
import { salesTrendData, monthlySalesData } from '../data/mockData';

const DarkTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-xl p-3 text-xs" style={{ background: 'rgba(10,15,30,0.95)', border: '1px solid rgba(6,182,212,0.3)', minWidth: 140 }}>
      <p className="text-cyan-400 font-semibold mb-1.5">{label}</p>
      {payload.map((p, i) => (
        <p key={i} className="flex justify-between gap-4" style={{ color: p.color }}>
          <span className="text-slate-400">{p.name}</span>
          <span className="font-bold">₹{Number(p.value).toLocaleString('en-IN')}</span>
        </p>
      ))}
    </div>
  );
};

const TICK = { fill: '#64748b', fontSize: 11 };
const GRID = { strokeDasharray: '3 3', stroke: 'rgba(99,102,241,0.1)' };

const SalesCharts = () => (
  <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
    {/* Weekly Sales Stacked Bar */}
    <div className="rounded-2xl p-5" style={{ background: 'rgba(15,22,40,0.85)', border: '1px solid rgba(99,102,241,0.18)', boxShadow: '0 8px 32px rgba(0,0,0,0.3)' }}>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-sm font-semibold text-white">Weekly Sales by Payment</h3>
          <p className="text-xs text-slate-500 mt-0.5">Revenue breakdown this week</p>
        </div>
        <span className="px-2.5 py-1 rounded-lg text-xs font-medium" style={{ background: 'rgba(6,182,212,0.1)', color: '#06b6d4', border: '1px solid rgba(6,182,212,0.2)' }}>This Week</span>
      </div>
      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={salesTrendData} margin={{ top: 4, right: 4, left: -10, bottom: 0 }} barSize={16}>
          <CartesianGrid {...GRID} vertical={false} />
          <XAxis dataKey="day" tick={TICK} axisLine={false} tickLine={false} />
          <YAxis tick={TICK} axisLine={false} tickLine={false} tickFormatter={v => `₹${v/1000}k`} />
          <Tooltip content={<DarkTooltip />} />
          <Legend wrapperStyle={{ fontSize: 11, color: '#94a3b8', paddingTop: 8 }} />
          <Bar dataKey="cash"   name="Cash"   stackId="a" fill="#10b981" radius={[0,0,0,0]} />
          <Bar dataKey="upi"    name="UPI"    stackId="a" fill="#06b6d4" radius={[0,0,0,0]} />
          <Bar dataKey="card"   name="Card"   stackId="a" fill="#8b5cf6" radius={[0,0,0,0]} />
          <Bar dataKey="credit" name="Credit" stackId="a" fill="#f59e0b" radius={[4,4,0,0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>

    {/* Monthly Revenue Line */}
    <div className="rounded-2xl p-5" style={{ background: 'rgba(15,22,40,0.85)', border: '1px solid rgba(99,102,241,0.18)', boxShadow: '0 8px 32px rgba(0,0,0,0.3)' }}>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-sm font-semibold text-white">Monthly Revenue Trend</h3>
          <p className="text-xs text-slate-500 mt-0.5">Year-to-date performance</p>
        </div>
        <span className="px-2.5 py-1 rounded-lg text-xs font-medium" style={{ background: 'rgba(139,92,246,0.1)', color: '#8b5cf6', border: '1px solid rgba(139,92,246,0.2)' }}>2026</span>
      </div>
      <ResponsiveContainer width="100%" height={220}>
        <LineChart data={monthlySalesData} margin={{ top: 4, right: 4, left: -10, bottom: 0 }}>
          <defs>
            <linearGradient id="lineGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid {...GRID} />
          <XAxis dataKey="month" tick={TICK} axisLine={false} tickLine={false} />
          <YAxis tick={TICK} axisLine={false} tickLine={false} tickFormatter={v => `₹${v/1000}k`} />
          <Tooltip content={<DarkTooltip />} />
          <Line type="monotone" dataKey="revenue" name="Revenue" stroke="#8b5cf6" strokeWidth={2.5} dot={false}
            activeDot={{ r: 5, fill: '#8b5cf6', stroke: '#0a0f1e', strokeWidth: 2 }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  </div>
);

export default SalesCharts;
