import React, { useState, useMemo } from 'react';
import { Search, Filter } from 'lucide-react';
import ProductCard from './ProductCard';

const CATEGORIES = ['All', 'Grains', 'Pulses', 'Oils', 'Spices', 'Essentials', 'Dairy'];

const ProductGrid = ({ products, onAddToCart }) => {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchFocus, setSearchFocus] = useState(false);

  const filtered = useMemo(() => {
    return products.filter(p => {
      const matchesCat = activeCategory === 'All' || p.category === activeCategory;
      const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase());
      return matchesCat && matchesSearch;
    });
  }, [products, search, activeCategory]);

  const lowStockCount = products.filter(p => p.stock < 10 || (p.stock / p.maxStock) < 0.25).length;

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="px-4 pt-4 pb-3 border-b flex-shrink-0" style={{ borderColor: 'rgba(99,102,241,0.15)' }}>
        <div className="flex items-center justify-between mb-3">
          <div>
            <h2 className="text-sm font-semibold text-white">Products</h2>
            <p className="text-xs text-slate-500">{filtered.length} of {products.length} items</p>
          </div>
          {lowStockCount > 0 && (
            <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-semibold"
              style={{ background: 'rgba(239,68,68,0.12)', color: '#ef4444', border: '1px solid rgba(239,68,68,0.3)' }}>
              ⚠ {lowStockCount} low stock
            </div>
          )}
        </div>

        {/* Search */}
        <div className="flex items-center gap-2 px-3 py-2 rounded-xl mb-3 transition-all duration-200"
          style={{
            background: searchFocus ? 'rgba(6,182,212,0.08)' : 'rgba(15,23,42,0.8)',
            border: searchFocus ? '1px solid rgba(6,182,212,0.4)' : '1px solid rgba(51,65,85,0.6)',
          }}>
          <Search size={13} className={searchFocus ? 'text-cyan-400' : 'text-slate-500'} />
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            onFocus={() => setSearchFocus(true)}
            onBlur={() => setSearchFocus(false)}
            className="bg-transparent text-xs text-white placeholder-slate-500 outline-none flex-1"
          />
        </div>

        {/* Category filters */}
        <div className="flex gap-1.5 overflow-x-auto pb-1" style={{ scrollbarWidth: 'none' }}>
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className="px-3 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap transition-all duration-200 flex-shrink-0"
              style={activeCategory === cat
                ? { background: 'linear-gradient(135deg, #06b6d4, #8b5cf6)', color: '#fff', boxShadow: '0 4px 12px rgba(6,182,212,0.3)' }
                : { background: 'rgba(30,41,59,0.8)', color: '#94a3b8', border: '1px solid rgba(51,65,85,0.6)' }
              }
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="flex-1 overflow-y-auto p-4">
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-48 text-slate-500">
            <Filter size={32} className="mb-2 opacity-30" />
            <p className="text-sm">No products found</p>
          </div>
        ) : (
          <div className="grid gap-3" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))' }}>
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
