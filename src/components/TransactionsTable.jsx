import React, { useState } from 'react';
import { ArrowUpDown, ExternalLink } from 'lucide-react';

const statusCfg = {
  Completed: { bg: 'rgba(16,185,129,0.12)',  color: '#10b981', border: 'rgba(16,185,129,0.3)'  },
  Pending:   { bg: 'rgba(245,158,11,0.12)',  color: '#f59e0b', border: 'rgba(245,158,11,0.3)'  },
  Failed:    { bg: 'rgba(239,68,68,0.12)',   color: '#ef4444', border: 'rgba(239,68,68,0.3)'   },
};

const paymentCfg = {
  Cash:   { bg: 'rgba(16,185,129,0.1)',  color: '#10b981' },
  UPI:    { bg: 'rgba(6,182,212,0.1)',   color: '#06b6d4' },
  Card:   { bg: 'rgba(139,92,246,0.1)', color: '#8b5cf6' },
  Credit: { bg: 'rgba(245,158,11,0.1)', color: '#f59e0b' },
};

const cols = [
  { key: 'id',            label: 'ID'          },
  { key: 'customer',      label: 'Customer'    },
  { key: 'product',       label: 'Product'     },
  { key: 'amount',        label: 'Amount'      },
  { key: 'paymentMethod', label: 'Payment'     },
  { key: 'status',        label: 'Status'      },
  { key: 'date',          label: 'Date'        },
];

const FILTERS = ['All', 'Completed', 'Pending', 'Failed'];

const TransactionsTable = ({ transactions }) => {
  const [filter, setFilter] = useState('All');
  const [sortKey, setSortKey] = useState(null);
  const [sortDir, setSortDir] = useState('asc');

  const handleSort = key => {
    if (sortKey === key) setSortDir(d => d === 'asc' ? 'desc' : 'asc');
    else { setSortKey(key); setSortDir('asc'); }
  };

  const data = [...transactions]
    .filter(t => filter === 'All' || t.status === filter)
    .sort((a, b) => {
      if (!sortKey) return 0;
      const va = a[sortKey], vb = b[sortKey];
      const cmp = typeof va === 'number' ? va - vb : String(va).localeCompare(String(vb));
      return sortDir === 'asc' ? cmp : -cmp;
    });

  return (
    <div className="rounded-2xl overflow-hidden" style={{ background: 'rgba(15,22,40,0.85)', border: '1px solid rgba(99,102,241,0.18)', boxShadow: '0 8px 32px rgba(0,0,0,0.3)' }}>
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4 border-b" style={{ borderColor: 'rgba(99,102,241,0.15)' }}>
        <div>
          <h3 className="text-sm font-semibold text-white">Recent Transactions</h3>
          <p className="text-xs text-slate-500 mt-0.5">{data.length} records</p>
        </div>
        <div className="flex gap-1.5">
          {FILTERS.map(f => (
            <button key={f} onClick={() => setFilter(f)}
              className="px-3 py-1 rounded-lg text-xs font-semibold transition-all duration-200"
              style={filter === f
                ? { background: 'rgba(6,182,212,0.15)', color: '#06b6d4', border: '1px solid rgba(6,182,212,0.3)' }
                : { background: 'rgba(30,41,59,0.8)', color: '#64748b', border: '1px solid rgba(51,65,85,0.5)' }
              }>
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b" style={{ borderColor: 'rgba(51,65,85,0.4)' }}>
              {cols.map(c => (
                <th key={c.key} onClick={() => handleSort(c.key)}
                  className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider cursor-pointer select-none transition-colors hover:text-cyan-400"
                  style={{ color: sortKey === c.key ? '#06b6d4' : '#64748b' }}>
                  <div className="flex items-center gap-1">
                    {c.label}
                    <ArrowUpDown size={10} className={sortKey === c.key ? 'text-cyan-400' : 'opacity-30'} />
                  </div>
                </th>
              ))}
              <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">Action</th>
            </tr>
          </thead>
          <tbody>
            {data.map((txn, i) => {
              const sc = statusCfg[txn.status] || statusCfg.Pending;
              const pc = paymentCfg[txn.paymentMethod] || paymentCfg.Cash;
              return (
                <tr key={txn.id} className="border-b transition-colors duration-150"
                  style={{ borderColor: 'rgba(30,41,59,0.6)' }}
                  onMouseEnter={e => e.currentTarget.style.background = 'rgba(6,182,212,0.04)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                >
                  <td className="px-5 py-3.5">
                    <span className="text-xs font-mono text-slate-400">{txn.id}</span>
                  </td>
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-2.5">
                      <div className="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold text-white flex-shrink-0"
                        style={{ background: `hsl(${txn.customer.charCodeAt(9) * 23 % 360}, 55%, 38%)` }}>
                        {txn.customer.charAt(0)}
                      </div>
                      <span className="text-white font-medium text-xs">{txn.customer}</span>
                    </div>
                  </td>
                  <td className="px-5 py-3.5 max-w-[180px]">
                    <span className="text-slate-300 text-xs truncate block">{txn.product}</span>
                  </td>
                  <td className="px-5 py-3.5">
                    <span className="text-white font-bold text-xs">₹{txn.amount.toLocaleString('en-IN')}</span>
                  </td>
                  <td className="px-5 py-3.5">
                    <span className="px-2 py-0.5 rounded-lg text-xs font-semibold" style={{ background: pc.bg, color: pc.color }}>
                      {txn.paymentMethod}
                    </span>
                  </td>
                  <td className="px-5 py-3.5">
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-bold" style={{ background: sc.bg, color: sc.color, border: `1px solid ${sc.border}` }}>
                      {txn.status}
                    </span>
                  </td>
                  <td className="px-5 py-3.5">
                    <span className="text-slate-500 text-xs">{new Date(txn.date).toLocaleDateString('en-IN', { day: '2-digit', month: 'short' })}</span>
                  </td>
                  <td className="px-5 py-3.5">
                    <button className="p-1.5 rounded-lg text-slate-500 hover:text-cyan-400 hover:bg-cyan-500/10 transition-all duration-200">
                      <ExternalLink size={12} />
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>

        {data.length === 0 && (
          <div className="flex items-center justify-center h-20 text-slate-500 text-xs">
            No transactions match the selected filter.
          </div>
        )}
      </div>

      <div className="px-5 py-3 border-t flex items-center justify-between" style={{ borderColor: 'rgba(51,65,85,0.4)' }}>
        <p className="text-xs text-slate-500">Showing {data.length} of {transactions.length}</p>
        <button className="text-xs text-cyan-400 hover:text-cyan-300 font-semibold transition-colors">View All →</button>
      </div>
    </div>
  );
};

export default TransactionsTable;
