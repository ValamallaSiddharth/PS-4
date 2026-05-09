import React from 'react';
import { AlertTriangle, Package } from 'lucide-react';

const LowStockAlerts = ({ products }) => {
  const critical = products.filter(p => p.stock > 0 && p.stock < 10);
  const low = products.filter(p => p.stock > 0 && p.stock >= 10 && (p.stock / p.maxStock) < 0.25);
  const oos = products.filter(p => p.stock === 0);

  if (critical.length === 0 && low.length === 0 && oos.length === 0) return null;

  return (
    <div className="rounded-2xl overflow-hidden" style={{ background: 'rgba(15,22,40,0.85)', border: '1px solid rgba(239,68,68,0.25)', boxShadow: '0 8px 32px rgba(0,0,0,0.3)' }}>
      <div className="px-5 py-3 flex items-center gap-2 border-b" style={{ background: 'rgba(239,68,68,0.08)', borderColor: 'rgba(239,68,68,0.2)' }}>
        <AlertTriangle size={15} className="text-red-400" />
        <h3 className="text-sm font-semibold text-red-300">Inventory Alerts</h3>
        <span className="ml-auto px-2 py-0.5 rounded-full text-xs font-bold" style={{ background: 'rgba(239,68,68,0.2)', color: '#ef4444' }}>
          {critical.length + low.length + oos.length} items
        </span>
      </div>

      <div className="p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {oos.map(p => (
          <AlertItem key={p.id} product={p} type="oos" />
        ))}
        {critical.map(p => (
          <AlertItem key={p.id} product={p} type="critical" />
        ))}
        {low.map(p => (
          <AlertItem key={p.id} product={p} type="low" />
        ))}
      </div>
    </div>
  );
};

const AlertItem = ({ product, type }) => {
  const config = {
    oos:      { bg: 'rgba(100,116,139,0.1)', border: 'rgba(100,116,139,0.3)', text: '#94a3b8', label: 'Out of Stock' },
    critical: { bg: 'rgba(239,68,68,0.1)',   border: 'rgba(239,68,68,0.35)',  text: '#ef4444', label: 'Critical'      },
    low:      { bg: 'rgba(245,158,11,0.1)',  border: 'rgba(245,158,11,0.3)', text: '#f59e0b', label: 'Low Stock'     },
  }[type];

  return (
    <div className="flex items-center gap-3 p-3 rounded-xl"
      style={{ background: config.bg, border: `1px solid ${config.border}` }}>
      <Package size={16} style={{ color: config.text, flexShrink: 0 }} />
      <div className="flex-1 min-w-0">
        <p className="text-xs font-semibold text-white truncate">{product.name}</p>
        <p className="text-xs" style={{ color: config.text }}>
          {product.stock > 0 ? `${product.stock} ${product.unit} left` : 'No stock'}
        </p>
      </div>
      <span className="text-xs font-bold px-2 py-0.5 rounded-full flex-shrink-0"
        style={{ background: `${config.border}`, color: config.text, border: `1px solid ${config.border}` }}>
        {config.label}
      </span>
    </div>
  );
};

export default LowStockAlerts;
