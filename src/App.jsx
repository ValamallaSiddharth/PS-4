import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import CustomerPanel from './components/CustomerPanel';
import ProductGrid from './components/ProductGrid';
import BillingPanel from './components/BillingPanel';
import Dashboard from './pages/Dashboard';
import TransactionsTable from './components/TransactionsTable';
import { initialProducts, initialCustomers, initialTransactions } from './data/mockData';

function App() {
  // ── Core State ────────────────────────────────────────────────────────────
  const [products, setProducts] = useState(initialProducts);
  const [customers] = useState(initialCustomers);
  const [transactions, setTransactions] = useState(initialTransactions);
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [cart, setCart] = useState([]);
  const [activeView, setActiveView] = useState('pos');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [darkMode, setDarkMode] = useState(true);

  const sidebarWidth = sidebarCollapsed ? 72 : 220;

  // ── Cart Operations ───────────────────────────────────────────────────────
  const addToCart = (product) => {
    const currentProduct = products.find(p => p.id === product.id);
    if (!currentProduct || currentProduct.stock === 0) return;

    setCart(prev => {
      const existing = prev.find(i => i.id === product.id);
      if (existing) {
        if (existing.quantity >= currentProduct.stock) return prev; // respect live stock
        return prev.map(i => i.id === product.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (id) => setCart(prev => prev.filter(i => i.id !== id));

  const updateQty = (id, delta) => {
    const liveStock = products.find(p => p.id === id)?.stock ?? Infinity;
    setCart(prev =>
      prev
        .map(i => {
          if (i.id !== id) return i;
          const newQty = i.quantity + delta;
          if (newQty < 1) return null;
          if (newQty > liveStock) return i;
          return { ...i, quantity: newQty };
        })
        .filter(Boolean)
    );
  };

  const checkout = (paymentMethod) => {
    if (cart.length === 0) return;
    const subtotal = cart.reduce((s, i) => s + i.price * i.quantity, 0);
    const total = subtotal + Math.round(subtotal * 0.02);

    // Reduce stock
    setProducts(prev =>
      prev.map(p => {
        const item = cart.find(i => i.id === p.id);
        return item ? { ...p, stock: Math.max(0, p.stock - item.quantity) } : p;
      })
    );

    // Add transaction
    const newTxn = {
      id: `TXN-${String(transactions.length + 1).padStart(3, '0')}`,
      customer: selectedCustomer?.name || 'Walk-in Customer',
      product: cart.map(i => `${i.name} (${i.quantity}${i.unit})`).join(', '),
      amount: total,
      paymentMethod,
      status: paymentMethod === 'Credit' ? 'Pending' : 'Completed',
      date: new Date().toISOString().split('T')[0],
    };
    setTransactions(prev => [newTxn, ...prev]);

    // Clear
    setCart([]);
    setSelectedCustomer(null);
  };

  // ── Layout ────────────────────────────────────────────────────────────────
  const NAVBAR_H = 64;

  return (
    <div style={{ background: '#0a0f1e', minHeight: '100vh', fontFamily: "'Inter', sans-serif" }}>
      {/* Sidebar */}
      <Sidebar
        activeView={activeView}
        onViewChange={setActiveView}
        collapsed={sidebarCollapsed}
        onToggle={() => setSidebarCollapsed(c => !c)}
      />

      {/* Content wrapper */}
      <div style={{ marginLeft: sidebarWidth, transition: 'margin-left 0.3s ease' }}>
        {/* Navbar */}
        <Navbar
          activeView={activeView}
          sidebarWidth={sidebarWidth}
          darkMode={darkMode}
          onToggleDark={() => setDarkMode(d => !d)}
        />

        {/* ── POS View ── */}
        {activeView === 'pos' && (
          <div style={{
            position: 'fixed',
            top: NAVBAR_H,
            left: sidebarWidth,
            right: 0,
            bottom: 0,
            display: 'flex',
            overflow: 'hidden',
            transition: 'left 0.3s ease',
          }}>
            {/* Customer Panel */}
            <div style={{
              width: 240,
              flexShrink: 0,
              overflowY: 'auto',
              borderRight: '1px solid rgba(99,102,241,0.15)',
              background: 'rgba(10,15,30,0.7)',
            }}>
              <CustomerPanel
                customers={customers}
                selectedCustomer={selectedCustomer}
                onSelectCustomer={setSelectedCustomer}
              />
            </div>

            {/* Product Grid */}
            <div style={{ flex: 1, overflowY: 'auto', background: 'rgba(10,15,30,0.5)' }}>
              <ProductGrid products={products} onAddToCart={addToCart} />
            </div>

            {/* Billing Panel */}
            <div style={{
              width: 285,
              flexShrink: 0,
              overflowY: 'auto',
              borderLeft: '1px solid rgba(99,102,241,0.15)',
              background: 'rgba(10,15,30,0.8)',
            }}>
              <BillingPanel
                cart={cart}
                selectedCustomer={selectedCustomer}
                onUpdateQty={updateQty}
                onRemove={removeFromCart}
                onCheckout={checkout}
              />
            </div>
          </div>
        )}

        {/* ── Analytics View ── */}
        {activeView === 'analytics' && (
          <main style={{ paddingTop: NAVBAR_H + 24, paddingLeft: 24, paddingRight: 24, paddingBottom: 32, minHeight: '100vh' }}>
            <Dashboard products={products} />
          </main>
        )}

        {/* ── Transactions View ── */}
        {activeView === 'transactions' && (
          <main style={{ paddingTop: NAVBAR_H + 24, paddingLeft: 24, paddingRight: 24, paddingBottom: 32, minHeight: '100vh' }}>
            <div className="mb-4">
              <h2 className="text-lg font-bold text-white">Transaction History</h2>
              <p className="text-sm text-slate-400 mt-0.5">All orders and payments logged here</p>
            </div>
            <TransactionsTable transactions={transactions} />
          </main>
        )}

        {/* ── Settings View ── */}
        {activeView === 'settings' && (
          <main style={{ paddingTop: NAVBAR_H + 24, paddingLeft: 24, paddingRight: 24, paddingBottom: 32, minHeight: '100vh' }}>
            <div className="flex flex-col items-center justify-center h-64 text-slate-500">
              <p className="text-2xl mb-2">⚙️</p>
              <p className="text-sm font-medium">Settings coming soon</p>
              <p className="text-xs mt-1 text-slate-600">Store configuration will be available here</p>
            </div>
          </main>
        )}
      </div>
    </div>
  );
}

export default App;
