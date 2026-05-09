import React from 'react';
import StatCard from '../components/StatCard';
import ChartsSection from '../components/ChartsSection';
import InsightsPanel from '../components/InsightsPanel';
import TransactionsTable from '../components/TransactionsTable';
import { statCards } from '../data/mockData';
import { RefreshCw, Download } from 'lucide-react';

const Dashboard = () => {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-white">Overview</h2>
          <p className="text-sm text-slate-400 mt-0.5">
            Here's what's happening with your store today.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-medium text-slate-400 bg-slate-800/60 border border-slate-700/50 hover:text-cyan-400 hover:border-cyan-500/30 transition-all duration-200">
            <RefreshCw size={13} />
            Refresh
          </button>
          <button
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold text-white border border-transparent transition-all duration-200"
            style={{ background: 'linear-gradient(135deg, #06b6d4, #8b5cf6)' }}
          >
            <Download size={13} />
            Export Report
          </button>
        </div>
      </div>

      {/* Stat Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {statCards.map((card, i) => (
          <StatCard key={card.id} {...card} delay={i * 100} />
        ))}
      </div>

      {/* Charts Section */}
      <ChartsSection />

      {/* Bottom Row: Insights + Transactions */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        <div className="xl:col-span-1">
          <InsightsPanel />
        </div>
        <div className="xl:col-span-2">
          <TransactionsTable />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
