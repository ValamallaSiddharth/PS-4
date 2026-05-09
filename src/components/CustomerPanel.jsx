import React, { useState } from 'react';
import { Search, Phone, CreditCard, ChevronRight, User } from 'lucide-react';

const CustomerPanel = ({ customers, selectedCustomer, onSelectCustomer }) => {
  const [search, setSearch] = useState('');

  const filtered = customers.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.phone.includes(search)
  );

  const getUsagePercent = (c) => Math.round((c.creditUsed / c.creditLimit) * 100);

  const getCreditColor = (pct) => {
    if (pct >= 80) return '#ef4444';
    if (pct >= 50) return '#f59e0b';
    return '#10b981';
  };

  return (
    <div className="flex flex-col h-full" style={{ minWidth: 220, maxWidth: 240 }}>
      <div className="px-3 pb-3 pt-1">
        <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Customers</p>
        <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-800/80 border border-slate-700/50">
          <Search size={13} className="text-slate-500 flex-shrink-0" />
          <input
            type="text"
            placeholder="Search customer..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="bg-transparent text-xs text-white placeholder-slate-500 outline-none w-full"
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-3 space-y-1.5 pb-3">
        {filtered.map(c => {
          const pct = getUsagePercent(c);
          const color = getCreditColor(pct);
          const isSelected = selectedCustomer?.id === c.id;

          return (
            <button
              key={c.id}
              onClick={() => onSelectCustomer(c)}
              className={`w-full text-left rounded-xl p-3 transition-all duration-200 border ${
                isSelected
                  ? 'bg-cyan-500/15 border-cyan-500/40'
                  : 'bg-slate-800/40 border-transparent hover:bg-slate-700/40 hover:border-slate-600/40'
              }`}
            >
              <div className="flex items-center gap-2 mb-2">
                <div
                  className="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold text-white flex-shrink-0"
                  style={{ background: `hsl(${(c.id * 47) % 360}, 60%, 40%)` }}
                >
                  {c.id}
                </div>
                <div className="flex-1 min-w-0">
                  <p className={`text-xs font-semibold truncate ${isSelected ? 'text-cyan-300' : 'text-white'}`}>{c.name}</p>
                  <p className="text-xs text-slate-500">{c.phone}</p>
                </div>
                {isSelected && <ChevronRight size={12} className="text-cyan-400 flex-shrink-0" />}
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-400">Credit Used</span>
                  <span style={{ color }} className="font-semibold">{pct}%</span>
                </div>
                <div className="h-1 bg-slate-700 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{ width: `${pct}%`, backgroundColor: color }}
                  />
                </div>
                {c.pendingDue > 0 && (
                  <div className="flex items-center gap-1 mt-1">
                    <CreditCard size={10} className="text-amber-400" />
                    <span className="text-xs text-amber-400 font-medium">Due: ₹{c.pendingDue.toLocaleString('en-IN')}</span>
                  </div>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default CustomerPanel;
