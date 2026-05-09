import React from 'react';
import {
  BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts';
import { productSalesData, categorySalesData } from '../data/mockData';

const DarkTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-xl p-3 text-xs" style={{ background: 'rgba(10,15,30,0.95)', border: '1px solid rgba(6,182,212,0.3)', minWidth: 140 }}>
      <p className="text-cyan-400 font-semibold mb-1.5">{label || payload[0]?.name}</p>
      {payload.map((p, i) => (
        <p key={i} className="flex justify-between gap-4" style={{ color: p.color || p.payload?.color }}>
          <span className="text-slate-400">{p.name}</span>
          <span className="font-bold">{typeof p.value === 'number' && p.name === 'Revenue' ? `₹${p.value.toLocaleString('en-IN')}` : p.value}</span>
        </p>
      ))}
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

const TICK = { fill: '#64748b', fontSize: 11 };
const GRID = { strokeDasharray: '3 3', stroke: 'rgba(99,102,241,0.1)' };

const ProductAnalytics = () => (
  <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
    {/* Top Products Bar */}
    <div className="xl:col-span-2 rounded-2xl p-5" style={{ background: 'rgba(15,22,40,0.85)', border: '1px solid rgba(99,102,241,0.18)', boxShadow: '0 8px 32px rgba(0,0,0,0.3)' }}>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-sm font-semibold text-white">Top Products by Sales</h3>
          <p className="text-xs text-slate-500 mt-0.5">Units sold vs revenue this month</p>
        </div>
      </div>
      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={productSalesData} margin={{ top: 4, right: 4, left: -10, bottom: 0 }} barGap={4}>
          <CartesianGrid {...GRID} vertical={false} />
          <XAxis dataKey="name" tick={TICK} axisLine={false} tickLine={false} />
          <YAxis tick={TICK} axisLine={false} tickLine={false} />
          <Tooltip content={<DarkTooltip />} />
          <Bar dataKey="sales"   name="Sales (units)" fill="#06b6d4" radius={[4,4,0,0]} maxBarSize={28} />
          <Bar dataKey="revenue" name="Revenue"        fill="#8b5cf6" radius={[4,4,0,0]} maxBarSize={28} />
        </BarChart>
      </ResponsiveContainer>
    </div>

    {/* Category Pie */}
    <div className="rounded-2xl p-5" style={{ background: 'rgba(15,22,40,0.85)', border: '1px solid rgba(99,102,241,0.18)', boxShadow: '0 8px 32px rgba(0,0,0,0.3)' }}>
      <div className="mb-4">
        <h3 className="text-sm font-semibold text-white">Sales by Category</h3>
        <p className="text-xs text-slate-500 mt-0.5">Revenue distribution</p>
      </div>
      <ResponsiveContainer width="100%" height={170}>
        <PieChart>
          <Pie data={categorySalesData} cx="50%" cy="50%" innerRadius={44} outerRadius={76}
            paddingAngle={3} dataKey="value" labelLine={false} label={renderLabel}>
            {categorySalesData.map((e, i) => <Cell key={i} fill={e.color} stroke="transparent" />)}
          </Pie>
          <Tooltip content={<DarkTooltip />} />
        </PieChart>
      </ResponsiveContainer>
      <div className="grid grid-cols-2 gap-1.5 mt-2">
        {categorySalesData.map(item => (
          <div key={item.name} className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: item.color }} />
            <span className="text-xs text-slate-400 truncate">{item.name}</span>
          </div>
        ))}
      </div>
    </div>
  </div>
);

export default ProductAnalytics;
