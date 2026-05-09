import React from 'react';
import StatCard from '../components/StatCard';
import SalesCharts from '../components/SalesCharts';
import ProductAnalytics from '../components/ProductAnalytics';
import PaymentAnalytics from '../components/PaymentAnalytics';
import InsightsPanel from '../components/InsightsPanel';
import LowStockAlerts from '../components/LowStockAlerts';
import { statCardsData } from '../data/mockData';

const SectionDivider = ({ label, sub }) => (
  <div style={{ marginBottom: 20 }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
      <div style={{ width: 3, height: 20, borderRadius: 2, background: 'linear-gradient(180deg,#06b6d4,#8b5cf6)', flexShrink: 0 }} />
      <h2 style={{ fontSize: 16, fontWeight: 800, color: '#f1f5f9', letterSpacing: '-0.01em' }}>{label}</h2>
    </div>
    {sub && <p style={{ fontSize: 12, color: '#475569', paddingLeft: 13 }}>{sub}</p>}
  </div>
);

const Dashboard = ({ products }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 40 }}>
    {/* ── Overview Stats ── */}
    <section>
      <SectionDivider label="Overview" sub="Live metrics for today's store performance" />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 16 }}>
        {statCardsData.map((card, i) => <StatCard key={card.id} {...card} delay={i * 80} />)}
      </div>
    </section>

    {/* ── Sales Charts ── */}
    <section>
      <SectionDivider label="Sales Analytics" sub="Payment method breakdown and monthly revenue trend" />
      <SalesCharts />
    </section>

    {/* ── Product Analytics ── */}
    <section>
      <SectionDivider label="Product Performance" sub="Best sellers and category revenue distribution" />
      <ProductAnalytics />
    </section>

    {/* ── Payment Analytics ── */}
    <section>
      <SectionDivider label="Payment Analytics" sub="Revenue share by payment method" />
      <PaymentAnalytics />
    </section>

    {/* ── Smart Insights ── (full width) */}
    <section>
      <InsightsPanel />
    </section>

    {/* ── Inventory Alerts ── (full width) */}
    <section>
      <LowStockAlerts products={products} />
    </section>
  </div>
);

export default Dashboard;
