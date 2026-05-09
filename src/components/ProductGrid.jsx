import React, { useState, useMemo } from 'react';
import { Search, AlertTriangle } from 'lucide-react';
import ProductCard from './ProductCard';

const CATEGORIES = ['All', 'Grains', 'Pulses', 'Oils', 'Spices', 'Essentials', 'Dairy'];

const catEmoji = {
  All: '🛒', Grains: '🌾', Pulses: '🫘', Oils: '🧴', Spices: '🌶️', Essentials: '🧂', Dairy: '🥛',
};

const ProductGrid = ({ products, onAddToCart }) => {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchFocus, setSearchFocus] = useState(false);

  const filtered = useMemo(() =>
    products.filter(p =>
      (activeCategory === 'All' || p.category === activeCategory) &&
      p.name.toLowerCase().includes(search.toLowerCase())
    ), [products, search, activeCategory]);

  const lowStockCount = products.filter(p => p.stock < 10 || (p.stock / p.maxStock) < 0.25).length;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      {/* Header bar */}
      <div style={{
        padding: '14px 16px 12px',
        borderBottom: '1px solid rgba(99,102,241,0.12)',
        flexShrink: 0,
        background: 'rgba(6,10,24,0.5)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ fontSize: 15, fontWeight: 800, color: '#f1f5f9' }}>Products</span>
              <span style={{
                padding: '2px 8px', borderRadius: 20, fontSize: 10, fontWeight: 700,
                background: 'rgba(99,102,241,0.12)', color: '#818cf8',
                border: '1px solid rgba(99,102,241,0.25)',
              }}>
                {filtered.length} / {products.length}
              </span>
            </div>
            <p style={{ fontSize: 11, color: '#475569', marginTop: 2 }}>Select items to add to bill</p>
          </div>
          {lowStockCount > 0 && (
            <div style={{
              display: 'flex', alignItems: 'center', gap: 5, padding: '5px 10px', borderRadius: 10,
              background: 'rgba(239,68,68,0.1)', color: '#f87171',
              border: '1px solid rgba(239,68,68,0.3)', fontSize: 11, fontWeight: 700,
            }}>
              <AlertTriangle size={12} />
              {lowStockCount} low stock
            </div>
          )}
        </div>

        {/* Search */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: 8,
          padding: '9px 14px', borderRadius: 14, marginBottom: 10,
          background: searchFocus ? 'rgba(6,182,212,0.07)' : 'rgba(10,16,35,0.9)',
          border: searchFocus ? '1px solid rgba(6,182,212,0.5)' : '1px solid rgba(51,65,85,0.5)',
          boxShadow: searchFocus ? '0 0 0 3px rgba(6,182,212,0.1)' : 'none',
          transition: 'all 0.2s',
        }}>
          <Search size={14} color={searchFocus ? '#06b6d4' : '#475569'} />
          <input
            type="text" placeholder="Search products by name..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            onFocus={() => setSearchFocus(true)}
            onBlur={() => setSearchFocus(false)}
            style={{
              background: 'transparent', border: 'none', outline: 'none',
              fontSize: 12, color: '#f1f5f9', width: '100%',
            }}
          />
        </div>

        {/* Category pills */}
        <div style={{ display: 'flex', gap: 6, overflowX: 'auto', paddingBottom: 2, scrollbarWidth: 'none' }}>
          {CATEGORIES.map(cat => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                style={{
                  display: 'flex', alignItems: 'center', gap: 4,
                  padding: '5px 12px', borderRadius: 20, border: 'none',
                  fontSize: 11, fontWeight: 700, whiteSpace: 'nowrap', flexShrink: 0,
                  cursor: 'pointer',
                  background: active
                    ? 'linear-gradient(135deg, #06b6d4, #8b5cf6)'
                    : 'rgba(15,22,42,0.9)',
                  color: active ? '#fff' : '#64748b',
                  boxShadow: active ? '0 4px 14px rgba(6,182,212,0.4)' : 'none',
                  border: active ? 'none' : '1px solid rgba(51,65,85,0.5)',
                  transform: active ? 'scale(1.04)' : 'scale(1)',
                  transition: 'all 0.2s ease',
                }}
              >
                <span style={{ fontSize: 13 }}>{catEmoji[cat]}</span> {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Product grid */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '14px 14px' }}>
        {filtered.length === 0 ? (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: 200, color: '#475569' }}>
            <span style={{ fontSize: 40, marginBottom: 10 }}>🔍</span>
            <p style={{ fontSize: 13, fontWeight: 600 }}>No products found</p>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(158px, 1fr))', gap: 12 }}>
            {filtered.map(p => (
              <ProductCard key={p.id} product={p} onAddToCart={onAddToCart} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductGrid;
