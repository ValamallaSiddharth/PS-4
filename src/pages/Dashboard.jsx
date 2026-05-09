import React from 'react';
import StatCard from '../components/StatCard';
import SalesCharts from '../components/SalesCharts';
import ProductAnalytics from '../components/ProductAnalytics';
import PaymentAnalytics from '../components/PaymentAnalytics';
import InsightsPanel from '../components/InsightsPanel';
import LowStockAlerts from '../components/LowStockAlerts';
import { statCardsData } from '../data/mockData';

const Dashboard = ({ products }) => (
  <div className="space-y-6">
    {/* Stat Cards */}
    <div>
      <h2 className="text-base font-bold text-white mb-4">Overview</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {statCardsData.map((card, i) => (
          <StatCard key={card.id} {...card} delay={i * 80} />
        ))}
      </div>
    </div>

    {/* Sales Charts */}
    <div>
      <h2 className="text-base font-bold text-white mb-4">Sales Analytics</h2>
      <SalesCharts />
    </div>

    {/* Product Analytics */}
    <div>
      <h2 className="text-base font-bold text-white mb-4">Product Performance</h2>
      <ProductAnalytics />
    </div>

    {/* Payment Analytics */}
    <div>
      <h2 className="text-base font-bold text-white mb-4">Payment Analytics</h2>
      <PaymentAnalytics />
    </div>

    {/* Insights + Low Stock */}
    <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
      <div>
        <h2 className="text-base font-bold text-white mb-4">Smart Insights</h2>
        <InsightsPanel />
      </div>
      <div>
        <h2 className="text-base font-bold text-white mb-4">Inventory Alerts</h2>
        <LowStockAlerts products={products} />
      </div>
    </div>
  </div>
);

export default Dashboard;
