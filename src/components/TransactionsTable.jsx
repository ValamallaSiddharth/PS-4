import React, { useState } from 'react';
import { recentTransactions } from '../data/mockData';
import { ArrowUpDown, ExternalLink } from 'lucide-react';

const statusClass = {
  Completed: 'status-completed',
  Pending: 'status-pending',
  Failed: 'status-failed',
};

const TransactionsTable = () => {
  const [sortField, setSortField] = useState(null);
  const [sortDir, setSortDir] = useState('asc');
  const [filter, setFilter] = useState('All');

  const filters = ['All', 'Completed', 'Pending', 'Failed'];

  const handleSort = (field) => {
    if (sortField === field) setSortDir(d => d === 'asc' ? 'desc' : 'asc');
    else { setSortField(field); setSortDir('asc'); }
  };

  const filtered = recentTransactions
    .filter(t => filter === 'All' || t.status === filter)
    .sort((a, b) => {
      if (!sortField) return 0;
      const valA = a[sortField];
      const valB = b[sortField];
      const cmp = typeof valA === 'number'
        ? valA - valB
        : String(valA).localeCompare(String(valB));
      return sortDir === 'asc' ? cmp : -cmp;
    });

  return (
    <div className="glass-card rounded-2xl overflow-hidden" style={{ boxShadow: '0 8px 32px rgba(0,0,0,0.3)' }}>
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-slate-700/50">
        <div>
          <h3 className="text-sm font-semibold text-white">Recent Transactions</h3>
          <p className="text-xs text-slate-500 mt-0.5">{filtered.length} records shown</p>
        </div>

        {/* Filter Pills */}
        <div className="flex gap-1.5">
          {filters.map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1 rounded-lg text-xs font-medium transition-all duration-200 ${
                filter === f
                  ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30'
                  : 'bg-slate-800/60 text-slate-400 border border-transparent hover:border-slate-600'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-700/40">
              {[
                { label: 'Transaction ID', field: 'id' },
                { label: 'Customer', field: 'customer' },
                { label: 'Product', field: 'product' },
                { label: 'Amount', field: 'amount' },
                { label: 'Status', field: 'status' },
                { label: 'Date', field: 'date' },
              ].map(col => (
                <th
                  key={col.field}
                  onClick={() => handleSort(col.field)}
                  className="px-5 py-3 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider cursor-pointer hover:text-cyan-400 transition-colors select-none"
                >
                  <div className="flex items-center gap-1">
                    {col.label}
                    <ArrowUpDown size={11} className={sortField === col.field ? 'text-cyan-400' : 'opacity-30'} />
                  </div>
                </th>
              ))}
              <th className="px-5 py-3 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider">
                Action
              </th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((txn, idx) => (
              <tr
                key={txn.id}
                className="border-b border-slate-800/60 hover:bg-cyan-500/5 transition-colors duration-150"
                style={{ animationDelay: `${idx * 50}ms` }}
              >
                <td className="px-5 py-3.5">
                  <span className="text-xs font-mono text-slate-400">{txn.id}</span>
                </td>
                <td className="px-5 py-3.5">
                  <div className="flex items-center gap-2.5">
                    <div
                      className="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold text-white flex-shrink-0"
                      style={{
                        background: `hsl(${(txn.customer.charCodeAt(0) * 7) % 360}, 60%, 40%)`,
                      }}
                    >
                      {txn.customer.charAt(0)}
                    </div>
                    <span className="text-white font-medium">{txn.customer}</span>
                  </div>
                </td>
                <td className="px-5 py-3.5">
                  <span className="text-slate-300">{txn.product}</span>
                </td>
                <td className="px-5 py-3.5">
                  <span className="text-white font-semibold">₹{txn.amount.toLocaleString('en-IN')}</span>
                </td>
                <td className="px-5 py-3.5">
                  <span className={`status-badge ${statusClass[txn.status]}`}>{txn.status}</span>
                </td>
                <td className="px-5 py-3.5">
                  <span className="text-slate-400 text-xs">
                    {new Date(txn.date).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}
                  </span>
                </td>
                <td className="px-5 py-3.5">
                  <button className="p-1.5 rounded-lg text-slate-500 hover:text-cyan-400 hover:bg-cyan-500/10 transition-all duration-200">
                    <ExternalLink size={13} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filtered.length === 0 && (
          <div className="flex items-center justify-center h-24 text-slate-500 text-sm">
            No transactions found for selected filter.
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="px-5 py-3 border-t border-slate-700/40 flex items-center justify-between">
        <p className="text-xs text-slate-500">Showing {filtered.length} of {recentTransactions.length} transactions</p>
        <button className="text-xs text-cyan-400 hover:text-cyan-300 font-medium transition-colors">
          View All Transactions →
        </button>
      </div>
    </div>
  );
};

export default TransactionsTable;
