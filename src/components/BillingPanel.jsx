import React, { useState } from 'react';
import { Trash2, Plus, Minus, ShoppingBag, CreditCard, Wallet, Smartphone, CheckCircle2, Receipt } from 'lucide-react';

const METHODS = [
  { id: 'Cash',   label: 'Cash',   icon: Wallet,      color: '#10b981', grad: 'linear-gradient(135deg, #10b981, #059669)' },
  { id: 'UPI',    label: 'UPI',    icon: Smartphone,  color: '#06b6d4', grad: 'linear-gradient(135deg, #06b6d4, #0284c7)' },
  { id: 'Card',   label: 'Card',   icon: CreditCard,  color: '#8b5cf6', grad: 'linear-gradient(135deg, #8b5cf6, #6d28d9)' },
  { id: 'Credit', label: 'Credit', icon: ShoppingBag, color: '#f59e0b', grad: 'linear-gradient(135deg, #f59e0b, #d97706)' },
];

const BillingPanel = ({ cart, selectedCustomer, onUpdateQty, onRemove, onCheckout }) => {
  const [method, setMethod] = useState('Cash');
  const [success, setSuccess] = useState(false);

  const subtotal = cart.reduce((s, i) => s + i.price * i.quantity, 0);
  const gst      = Math.round(subtotal * 0.02);
  const total    = subtotal + gst;
  const selMethod = METHODS.find(m => m.id === method);

  const handleCheckout = () => {
    if (!cart.length) return;
    onCheckout(method);
    setSuccess(true);
    setTimeout(() => setSuccess(false), 2200);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      {/* Header */}
      <div style={{
        padding: '14px 14px 12px',
        borderBottom: '1px solid rgba(99,102,241,0.12)',
        flexShrink: 0,
        background: 'rgba(6,10,24,0.5)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
            <div style={{
              width: 30, height: 30, borderRadius: 9,
              background: 'linear-gradient(135deg, #06b6d4, #8b5cf6)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <Receipt size={14} color="#fff" />
            </div>
            <div>
              <span style={{ fontSize: 13, fontWeight: 800, color: '#f1f5f9' }}>Billing</span>
              <p style={{ fontSize: 10, color: '#475569' }}>POS Checkout</p>
            </div>
          </div>
          {cart.length > 0 && (
            <div style={{
              padding: '3px 10px', borderRadius: 20, fontSize: 11, fontWeight: 800,
              background: 'rgba(6,182,212,0.15)', color: '#06b6d4',
              border: '1px solid rgba(6,182,212,0.3)',
            }}>
              {cart.length} item{cart.length > 1 ? 's' : ''}
            </div>
          )}
        </div>

        {/* Customer info */}
        {selectedCustomer ? (
          <div style={{
            padding: '10px 12px', borderRadius: 12,
            background: 'linear-gradient(135deg, rgba(6,182,212,0.1), rgba(139,92,246,0.08))',
            border: '1px solid rgba(6,182,212,0.3)',
          }}>
            <p style={{ fontSize: 12, fontWeight: 700, color: '#22d3ee' }}>{selectedCustomer.name}</p>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 3 }}>
              <span style={{ fontSize: 10, color: '#64748b' }}>Limit: ₹{selectedCustomer.creditLimit.toLocaleString('en-IN')}</span>
              {selectedCustomer.pendingDue > 0 && (
                <span style={{ fontSize: 10, color: '#f59e0b', fontWeight: 700 }}>
                  Due: ₹{selectedCustomer.pendingDue.toLocaleString('en-IN')}
                </span>
              )}
            </div>
          </div>
        ) : (
          <div style={{
            padding: '10px 12px', borderRadius: 12, textAlign: 'center',
            background: 'rgba(13,19,38,0.6)', border: '1px dashed rgba(99,102,241,0.2)',
          }}>
            <p style={{ fontSize: 11, color: '#475569' }}>← Select a customer or walk-in</p>
          </div>
        )}
      </div>

      {/* Cart items */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '10px 12px', display: 'flex', flexDirection: 'column', gap: 8 }}>
        {cart.length === 0 ? (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', color: '#334155' }}>
            <span style={{ fontSize: 44, marginBottom: 10, opacity: 0.4 }}>🛒</span>
            <p style={{ fontSize: 12, fontWeight: 600, color: '#475569' }}>Cart is empty</p>
            <p style={{ fontSize: 10, color: '#334155', marginTop: 4 }}>Add products from the grid</p>
          </div>
        ) : cart.map(item => (
          <div key={item.id} style={{
            padding: '10px 12px', borderRadius: 14,
            background: 'rgba(13,19,38,0.85)',
            border: '1px solid rgba(99,102,241,0.15)',
            transition: 'border-color 0.2s',
          }}>
            <div style={{ display: 'flex', gap: 8, marginBottom: 8 }}>
              <div style={{
                width: 32, height: 32, borderRadius: 10, flexShrink: 0, fontSize: 18,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                background: 'rgba(99,102,241,0.1)',
              }}>
                {item.emoji}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <p style={{ fontSize: 11, fontWeight: 700, color: '#e2e8f0', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {item.name}
                </p>
                <p style={{ fontSize: 10, color: '#475569' }}>₹{item.price}/{item.unit}</p>
              </div>
              <button onClick={() => onRemove(item.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#334155', padding: 2, transition: 'color 0.15s' }}
                onMouseEnter={e => e.currentTarget.style.color = '#ef4444'}
                onMouseLeave={e => e.currentTarget.style.color = '#334155'}>
                <Trash2 size={12} />
              </button>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <button onClick={() => onUpdateQty(item.id, -1)} style={{
                  width: 24, height: 24, borderRadius: 8, border: '1px solid rgba(99,102,241,0.2)',
                  background: 'rgba(30,41,59,0.8)', color: '#94a3b8', cursor: 'pointer',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.15s',
                }}>
                  <Minus size={10} />
                </button>
                <span style={{ fontSize: 13, fontWeight: 800, color: '#f1f5f9', minWidth: 20, textAlign: 'center' }}>
                  {item.quantity}
                </span>
                <button onClick={() => onUpdateQty(item.id, 1)} style={{
                  width: 24, height: 24, borderRadius: 8, border: '1px solid rgba(6,182,212,0.3)',
                  background: 'rgba(6,182,212,0.1)', color: '#06b6d4', cursor: 'pointer',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.15s',
                }}>
                  <Plus size={10} />
                </button>
              </div>
              <p style={{ fontSize: 13, fontWeight: 800, color: '#f1f5f9' }}>
                ₹{(item.price * item.quantity).toLocaleString('en-IN')}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Footer: Payment + Total + Checkout */}
      <div style={{ flexShrink: 0, padding: '10px 12px 14px', borderTop: '1px solid rgba(99,102,241,0.12)' }}>
        {/* Payment method grid */}
        <p style={{ fontSize: 10, fontWeight: 700, color: '#64748b', letterSpacing: '0.07em', marginBottom: 8, textTransform: 'uppercase' }}>
          Payment Method
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6, marginBottom: cart.length ? 12 : 0 }}>
          {METHODS.map(({ id, label, icon: Icon, color, grad }) => {
            const active = method === id;
            return (
              <button key={id} onClick={() => setMethod(id)} style={{
                display: 'flex', alignItems: 'center', gap: 7,
                padding: '8px 10px', borderRadius: 12, border: 'none', cursor: 'pointer',
                background: active ? grad : 'rgba(13,19,38,0.9)',
                color: active ? '#fff' : '#64748b',
                border: active ? 'none' : '1px solid rgba(51,65,85,0.5)',
                boxShadow: active ? `0 4px 14px ${color}40` : 'none',
                transform: active ? 'scale(1.03)' : 'scale(1)',
                transition: 'all 0.2s ease',
                fontSize: 12, fontWeight: 700,
              }}>
                <Icon size={13} /> {label}
              </button>
            );
          })}
        </div>

        {/* Totals */}
        {cart.length > 0 && (
          <div style={{
            padding: '10px 12px', borderRadius: 12, marginBottom: 10,
            background: 'rgba(13,19,38,0.85)', border: '1px solid rgba(99,102,241,0.15)',
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5 }}>
              <span style={{ fontSize: 11, color: '#64748b' }}>Subtotal</span>
              <span style={{ fontSize: 11, color: '#e2e8f0', fontWeight: 600 }}>₹{subtotal.toLocaleString('en-IN')}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8, paddingBottom: 8, borderBottom: '1px solid rgba(51,65,85,0.5)' }}>
              <span style={{ fontSize: 11, color: '#64748b' }}>GST (2%)</span>
              <span style={{ fontSize: 11, color: '#e2e8f0', fontWeight: 600 }}>₹{gst.toLocaleString('en-IN')}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: 13, color: '#f1f5f9', fontWeight: 700 }}>Total</span>
              <span style={{ fontSize: 18, fontWeight: 900, color: selMethod?.color || '#06b6d4' }}>
                ₹{total.toLocaleString('en-IN')}
              </span>
            </div>
          </div>
        )}

        {/* Checkout button */}
        <button
          onClick={handleCheckout}
          disabled={!cart.length}
          style={{
            width: '100%', padding: '12px 0', borderRadius: 14, border: 'none',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
            fontSize: 13, fontWeight: 800, cursor: !cart.length ? 'not-allowed' : 'pointer',
            background: !cart.length
              ? 'rgba(30,41,59,0.6)'
              : success
                ? 'linear-gradient(135deg, #10b981, #059669)'
                : selMethod?.grad || 'linear-gradient(135deg, #06b6d4, #8b5cf6)',
            color: !cart.length ? '#334155' : '#fff',
            boxShadow: !cart.length ? 'none' : success
              ? '0 6px 20px rgba(16,185,129,0.5)'
              : `0 6px 20px ${selMethod?.color || '#06b6d4'}50`,
            transition: 'all 0.25s ease',
            letterSpacing: '0.02em',
          }}
        >
          {success ? (
            <><CheckCircle2 size={16} /> Sale Complete! 🎉</>
          ) : !cart.length ? (
            <>Add items to checkout</>
          ) : (
            <><ShoppingBag size={15} /> Pay ₹{total.toLocaleString('en-IN')} · {method}</>
          )}
        </button>
      </div>
    </div>
  );
};

export default BillingPanel;
