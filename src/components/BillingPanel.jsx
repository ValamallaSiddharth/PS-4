import React, { useState } from 'react';
import { Trash2, Plus, Minus, ShoppingBag, CreditCard, Wallet, Smartphone, CheckCircle2 } from 'lucide-react';

const PAYMENT_METHODS = [
  { id: 'Cash',   label: 'Cash',   icon: Wallet,      color: '#10b981' },
  { id: 'UPI',    label: 'UPI',    icon: Smartphone,  color: '#06b6d4' },
  { id: 'Card',   label: 'Card',   icon: CreditCard,  color: '#8b5cf6' },
  { id: 'Credit', label: 'Credit', icon: ShoppingBag, color: '#f59e0b' },
];

const BillingPanel = ({ cart, selectedCustomer, onUpdateQty, onRemove, onCheckout }) => {
  const [paymentMethod, setPaymentMethod] = useState('Cash');
  const [success, setSuccess] = useState(false);

  const subtotal = cart.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const tax = Math.round(subtotal * 0.02);
  const total = subtotal + tax;

  const handleCheckout = () => {
    if (cart.length === 0) return;
    onCheckout(paymentMethod);
    setSuccess(true);
    setTimeout(() => setSuccess(false), 2000);
  };

  return (
    <div className="flex flex-col h-full" style={{ minWidth: 260, maxWidth: 290 }}>
      {/* Header */}
      <div className="px-4 py-4 border-b flex-shrink-0" style={{ borderColor: 'rgba(99,102,241,0.15)' }}>
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold text-white flex items-center gap-2">
            <ShoppingBag size={15} className="text-cyan-400" /> Billing
          </h2>
          {cart.length > 0 && (
            <span className="px-2 py-0.5 rounded-full text-xs font-bold" style={{ background: 'rgba(6,182,212,0.15)', color: '#06b6d4' }}>
              {cart.length} items
            </span>
          )}
        </div>

        {/* Selected Customer */}
        {selectedCustomer ? (
          <div className="mt-3 p-2.5 rounded-xl" style={{ background: 'rgba(6,182,212,0.08)', border: '1px solid rgba(6,182,212,0.2)' }}>
            <p className="text-xs font-semibold text-cyan-300">{selectedCustomer.name}</p>
            <p className="text-xs text-slate-400">
              Due: <span className="text-amber-400 font-medium">₹{selectedCustomer.pendingDue.toLocaleString('en-IN')}</span>
              &nbsp;·&nbsp; Limit: ₹{selectedCustomer.creditLimit.toLocaleString('en-IN')}
            </p>
          </div>
        ) : (
          <div className="mt-3 p-2.5 rounded-xl text-center" style={{ background: 'rgba(30,41,59,0.6)', border: '1px dashed rgba(99,102,241,0.2)' }}>
            <p className="text-xs text-slate-500">← Select a customer</p>
          </div>
        )}
      </div>

      {/* Cart Items */}
      <div className="flex-1 overflow-y-auto px-3 py-2">
        {cart.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-40 text-slate-500">
            <ShoppingBag size={32} className="mb-2 opacity-20" />
            <p className="text-xs">Cart is empty</p>
            <p className="text-xs opacity-60 mt-1">Add products to bill</p>
          </div>
        ) : (
          <div className="space-y-2">
            {cart.map(item => (
              <div key={item.id} className="p-3 rounded-xl transition-all duration-200"
                style={{ background: 'rgba(15,22,40,0.8)', border: '1px solid rgba(99,102,241,0.15)' }}>
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-white leading-tight truncate">{item.name}</p>
                    <p className="text-xs text-slate-400">₹{item.price}/{item.unit}</p>
                  </div>
                  <button onClick={() => onRemove(item.id)}
                    className="text-slate-500 hover:text-red-400 transition-colors flex-shrink-0 p-0.5">
                    <Trash2 size={12} />
                  </button>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    <button onClick={() => onUpdateQty(item.id, -1)}
                      className="w-6 h-6 rounded-lg flex items-center justify-center text-slate-400 hover:text-white transition-colors"
                      style={{ background: 'rgba(51,65,85,0.8)' }}>
                      <Minus size={10} />
                    </button>
                    <span className="text-xs font-bold text-white w-6 text-center">{item.quantity}</span>
                    <button onClick={() => onUpdateQty(item.id, 1)}
                      className="w-6 h-6 rounded-lg flex items-center justify-center text-slate-400 hover:text-cyan-400 transition-colors"
                      style={{ background: 'rgba(51,65,85,0.8)' }}>
                      <Plus size={10} />
                    </button>
                  </div>
                  <p className="text-xs font-bold text-white">₹{(item.price * item.quantity).toLocaleString('en-IN')}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Payment & Total */}
      <div className="px-3 pb-4 pt-2 border-t flex-shrink-0" style={{ borderColor: 'rgba(99,102,241,0.15)' }}>
        {/* Payment Methods */}
        <p className="text-xs font-semibold text-slate-400 mb-2 uppercase tracking-wider">Payment Method</p>
        <div className="grid grid-cols-2 gap-1.5 mb-3">
          {PAYMENT_METHODS.map(({ id, label, icon: Icon, color }) => (
            <button
              key={id}
              onClick={() => setPaymentMethod(id)}
              className="flex items-center gap-1.5 px-2.5 py-2 rounded-xl text-xs font-semibold transition-all duration-200"
              style={paymentMethod === id
                ? { background: `${color}20`, color, border: `1px solid ${color}50`, boxShadow: `0 0 12px ${color}30` }
                : { background: 'rgba(15,23,42,0.8)', color: '#64748b', border: '1px solid rgba(51,65,85,0.5)' }}
            >
              <Icon size={12} /> {label}
            </button>
          ))}
        </div>

        {/* Totals */}
        {cart.length > 0 && (
          <div className="space-y-1.5 mb-3 p-3 rounded-xl" style={{ background: 'rgba(15,22,40,0.6)', border: '1px solid rgba(99,102,241,0.12)' }}>
            <div className="flex justify-between text-xs text-slate-400">
              <span>Subtotal</span><span className="text-white">₹{subtotal.toLocaleString('en-IN')}</span>
            </div>
            <div className="flex justify-between text-xs text-slate-400">
              <span>GST (2%)</span><span className="text-white">₹{tax.toLocaleString('en-IN')}</span>
            </div>
            <div className="border-t pt-1.5 flex justify-between text-sm font-bold" style={{ borderColor: 'rgba(99,102,241,0.2)' }}>
              <span className="text-white">Total</span>
              <span style={{ color: '#06b6d4' }}>₹{total.toLocaleString('en-IN')}</span>
            </div>
          </div>
        )}

        {/* Checkout */}
        <button
          onClick={handleCheckout}
          disabled={cart.length === 0}
          className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold transition-all duration-300"
          style={cart.length === 0
            ? { background: '#1e293b', color: '#475569', cursor: 'not-allowed' }
            : success
              ? { background: 'linear-gradient(135deg, #10b981, #0d9488)', color: '#fff', boxShadow: '0 4px 16px rgba(16,185,129,0.4)' }
              : { background: 'linear-gradient(135deg, #06b6d4, #8b5cf6)', color: '#fff', boxShadow: '0 4px 16px rgba(6,182,212,0.35)' }
          }
        >
          {success ? (
            <><CheckCircle2 size={16} /> Sale Complete!</>
          ) : (
            <><ShoppingBag size={14} /> Checkout · {paymentMethod}</>
          )}
        </button>
      </div>
    </div>
  );
};

export default BillingPanel;
