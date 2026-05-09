import React from 'react';
import { ShoppingCart, Package, AlertTriangle } from 'lucide-react';

const categoryColors = {
  Grains:     { bg: 'rgba(6,182,212,0.12)',   border: 'rgba(6,182,212,0.3)',   text: '#06b6d4' },
  Pulses:     { bg: 'rgba(139,92,246,0.12)',  border: 'rgba(139,92,246,0.3)',  text: '#8b5cf6' },
  Oils:       { bg: 'rgba(245,158,11,0.12)',  border: 'rgba(245,158,11,0.3)',  text: '#f59e0b' },
  Spices:     { bg: 'rgba(239,68,68,0.12)',   border: 'rgba(239,68,68,0.3)',   text: '#ef4444' },
  Essentials: { bg: 'rgba(16,185,129,0.12)',  border: 'rgba(16,185,129,0.3)',  text: '#10b981' },
  Dairy:      { bg: 'rgba(59,130,246,0.12)',  border: 'rgba(59,130,246,0.3)',  text: '#3b82f6' },
};

const ProductCard = ({ product, onAddToCart }) => {
  const stockPct = (product.stock / product.maxStock) * 100;
  const isCritical = product.stock > 0 && product.stock < 10;
  const isLow = !isCritical && stockPct < 25;
  const isOOS = product.stock === 0;
  const cat = categoryColors[product.category] || { bg: 'rgba(100,116,139,0.12)', border: 'rgba(100,116,139,0.3)', text: '#64748b' };

  return (
    <div
      className="relative flex flex-col rounded-2xl p-4 transition-all duration-300 cursor-pointer group"
      style={{
        background: 'rgba(15,22,40,0.85)',
        border: isCritical ? '1px solid rgba(239,68,68,0.4)' : '1px solid rgba(99,102,241,0.18)',
        boxShadow: '0 4px 20px rgba(0,0,0,0.3)',
      }}
      onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 12px 32px rgba(0,0,0,0.4)'; }}
      onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,0,0,0.3)'; }}
    >
      {/* Badge */}
      {isOOS && (
        <div className="absolute top-2 right-2 px-2 py-0.5 rounded-full text-xs font-bold bg-slate-700 text-slate-400">Out of Stock</div>
      )}
      {isCritical && !isOOS && (
        <div className="absolute top-2 right-2 flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-bold" style={{ background: 'rgba(239,68,68,0.18)', color: '#ef4444', border: '1px solid rgba(239,68,68,0.35)' }}>
          <AlertTriangle size={9} /> Very Few Left
        </div>
      )}
      {isLow && (
        <div className="absolute top-2 right-2 px-2 py-0.5 rounded-full text-xs font-bold" style={{ background: 'rgba(245,158,11,0.15)', color: '#f59e0b', border: '1px solid rgba(245,158,11,0.3)' }}>
          Low Stock
        </div>
      )}

      {/* Icon area */}
      <div className="w-full h-16 rounded-xl flex items-center justify-center mb-3 transition-all duration-300 group-hover:scale-105"
        style={{ background: cat.bg, border: `1px solid ${cat.border}` }}>
        <Package size={28} style={{ color: cat.text }} />
      </div>

      {/* Category */}
      <span className="text-xs font-semibold px-2 py-0.5 rounded-full mb-2 self-start"
        style={{ background: cat.bg, color: cat.text }}>
        {product.category}
      </span>

      {/* Name */}
      <h3 className="text-sm font-semibold text-white leading-tight mb-1">{product.name}</h3>

      {/* Price */}
      <p className="text-base font-bold mb-3" style={{ color: '#06b6d4' }}>
        ₹{product.price}
        <span className="text-xs text-slate-400 font-normal">/{product.unit}</span>
      </p>

      {/* Stock bar */}
      <div className="mb-3">
        <div className="flex justify-between text-xs mb-1">
          <span className="text-slate-500">Stock</span>
          <span className="font-medium" style={{ color: isCritical ? '#ef4444' : isLow ? '#f59e0b' : '#94a3b8' }}>
            {product.stock} {product.unit}
          </span>
        </div>
        <div className="h-1 rounded-full" style={{ background: 'rgba(51,65,85,0.8)' }}>
          <div className="h-full rounded-full transition-all duration-500"
            style={{ width: `${Math.min(100, stockPct)}%`, backgroundColor: isCritical ? '#ef4444' : isLow ? '#f59e0b' : '#10b981' }} />
        </div>
      </div>

      {/* Add to cart */}
      <button
        onClick={() => !isOOS && onAddToCart(product)}
        disabled={isOOS}
        className="w-full flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-semibold transition-all duration-200 mt-auto"
        style={isOOS
          ? { background: '#1e293b', color: '#475569', cursor: 'not-allowed' }
          : { background: 'linear-gradient(135deg, #06b6d4, #8b5cf6)', color: '#fff', boxShadow: '0 4px 12px rgba(6,182,212,0.3)' }}
      >
        <ShoppingCart size={12} />
        {isOOS ? 'Out of Stock' : 'Add to Cart'}
      </button>
    </div>
  );
};

export default ProductCard;
