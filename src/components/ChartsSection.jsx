import React from 'react';
import {
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  ResponsiveContainer,
} from 'recharts';
import { salesTrendData, topProductsData, creditDistributionData } from '../data/mockData';

// ── Custom Tooltip Styles ──────────────────────────────────────────────────────
const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div
        className="glass-card rounded-xl p-3 text-xs"
        style={{ border: '1px solid rgba(6,182,212,0.3)', minWidth: 140 }}
      >
        <p className="text-cyan-400 font-semibold mb-2">{label}</p>
        {payload.map((p, i) => (
          <p key={i} style={{ color: p.color }} className="flex justify-between gap-4">
            <span className="text-slate-400">{p.name}</span>
            <span className="font-bold">
              {typeof p.value === 'number' && p.name?.toLowerCase().includes('revenue')
                ? `₹${p.value.toLocaleString('en-IN')}`
                : p.value.toLocaleString('en-IN')}
            </span>
          </p>
        ))}
      </div>
    );
  }
  return null;
};

const PieCustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    return (
      <div className="glass-card rounded-xl p-3 text-xs" style={{ border: '1px solid rgba(6,182,212,0.3)' }}>
        <p style={{ color: payload[0].payload.color }} className="font-bold">{payload[0].name}</p>
        <p className="text-white font-semibold">{payload[0].value}%</p>
      </div>
    );
  }
  return null;
};

const RADIAN = Math.PI / 180;
const renderCustomizedLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent, name }) => {
  const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);
  if (percent < 0.08) return null;
  return (
    <text x={x} y={y} fill="white" textAnchor="middle" dominantBaseline="central" fontSize={11} fontWeight={600}>
      {`${(percent * 100).toFixed(0)}%`}
    </text>
  );
};

// ── Chart Section ─────────────────────────────────────────────────────────────
const ChartsSection = () => {
  return (
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
      {/* Sales Trend – Line Chart (spans 2 cols) */}
      <div className="xl:col-span-2 glass-card rounded-2xl p-5" style={{ boxShadow: '0 8px 32px rgba(0,0,0,0.3)' }}>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-sm font-semibold text-white">Sales Trend</h3>
            <p className="text-xs text-slate-500 mt-0.5">Revenue & orders over 12 months</p>
          </div>
          <span className="px-3 py-1 rounded-lg text-xs font-medium bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
            2026
          </span>
        </div>
        <ResponsiveContainer width="100%" height={240}>
          <LineChart data={salesTrendData} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
            <defs>
              <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#06b6d4" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(99,102,241,0.1)" />
            <XAxis dataKey="month" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `₹${(v/1000).toFixed(0)}k`} />
            <Tooltip content={<CustomTooltip />} />
            <Legend wrapperStyle={{ fontSize: 12, color: '#94a3b8', paddingTop: 8 }} />
            <Line
              type="monotone" dataKey="revenue" name="Revenue"
              stroke="#06b6d4" strokeWidth={2.5} dot={false}
              activeDot={{ r: 5, fill: '#06b6d4', stroke: '#0a0f1e', strokeWidth: 2 }}
            />
            <Line
              type="monotone" dataKey="orders" name="Orders"
              stroke="#8b5cf6" strokeWidth={2} dot={false} strokeDasharray="4 2"
              activeDot={{ r: 4, fill: '#8b5cf6', stroke: '#0a0f1e', strokeWidth: 2 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Credit Distribution – Pie Chart */}
      <div className="glass-card rounded-2xl p-5" style={{ boxShadow: '0 8px 32px rgba(0,0,0,0.3)' }}>
        <div className="mb-4">
          <h3 className="text-sm font-semibold text-white">Credit Distribution</h3>
          <p className="text-xs text-slate-500 mt-0.5">Customer payment breakdown</p>
        </div>
        <ResponsiveContainer width="100%" height={180}>
          <PieChart>
            <Pie
              data={creditDistributionData}
              cx="50%" cy="50%"
              innerRadius={48} outerRadius={80}
              paddingAngle={3}
              dataKey="value"
              labelLine={false}
              label={renderCustomizedLabel}
            >
              {creditDistributionData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} stroke="transparent" />
              ))}
            </Pie>
            <Tooltip content={<PieCustomTooltip />} />
          </PieChart>
        </ResponsiveContainer>
        {/* Legend */}
        <div className="grid grid-cols-2 gap-2 mt-2">
          {creditDistributionData.map((item) => (
            <div key={item.name} className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: item.color }} />
              <span className="text-xs text-slate-400 leading-tight">{item.name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Top Products – Bar Chart (full width) */}
      <div className="xl:col-span-3 glass-card rounded-2xl p-5" style={{ boxShadow: '0 8px 32px rgba(0,0,0,0.3)' }}>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-sm font-semibold text-white">Top Products by Sales</h3>
            <p className="text-xs text-slate-500 mt-0.5">Units sold & revenue per product</p>
          </div>
          <span className="px-3 py-1 rounded-lg text-xs font-medium bg-purple-500/10 text-purple-400 border border-purple-500/20">
            May 2026
          </span>
        </div>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={topProductsData} margin={{ top: 5, right: 10, left: -10, bottom: 0 }} barGap={4}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(99,102,241,0.1)" vertical={false} />
            <XAxis dataKey="product" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
            <Tooltip content={<CustomTooltip />} />
            <Legend wrapperStyle={{ fontSize: 12, color: '#94a3b8', paddingTop: 8 }} />
            <Bar dataKey="sales" name="Sales (units)" fill="#06b6d4" radius={[4, 4, 0, 0]} maxBarSize={36} />
            <Bar dataKey="revenue" name="Revenue (₹)" fill="#8b5cf6" radius={[4, 4, 0, 0]} maxBarSize={36} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default ChartsSection;
