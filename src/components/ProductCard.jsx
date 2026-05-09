import React, { useState } from 'react';
import { ShoppingCart, AlertTriangle } from 'lucide-react';

// Category visual themes
const CAT = {
  Grains:     { from: '#f59e0b', to: '#d97706', glow: 'rgba(245,158,11,0.4)',   text: '#fbbf24', label: '#78350f' },
  Pulses:     { from: '#a855f7', to: '#7c3aed', glow: 'rgba(168,85,247,0.4)',   text: '#c084fc', label: '#4c1d95' },
  Oils:       { from: '#0ea5e9', to: '#0284c7', glow: 'rgba(14,165,233,0.4)',   text: '#38bdf8', label: '#0c4a6e' },
  Spices:     { from: '#f43f5e', to: '#e11d48', glow: 'rgba(244,63,94,0.4)',    text: '#fb7185', label: '#881337' },
  Essentials: { from: '#10b981', to: '#059669', glow: 'rgba(16,185,129,0.4)',   text: '#34d399', label: '#064e3b' },
  Dairy:      { from: '#3b82f6', to: '#2563eb', glow: 'rgba(59,130,246,0.4)',   text: '#60a5fa', label: '#1e3a8a' },
};

// Per-product illustrated background using CSS gradient art
const PRODUCT_ART = {
  'Basmati Rice':    { emoji: '🌾', bg: 'linear-gradient(135deg,#78350f 0%,#92400e 50%,#b45309 100%)'    },
  'Wheat Flour':     { emoji: '🌾', bg: 'linear-gradient(135deg,#44403c 0%,#57534e 50%,#78716c 100%)'    },
  'Toor Dal':        { emoji: '🫘', bg: 'linear-gradient(135deg,#581c87 0%,#6b21a8 50%,#7e22ce 100%)'    },
  'Chana Dal':       { emoji: '🫘', bg: 'linear-gradient(135deg,#3b0764 0%,#4c1d95 50%,#5b21b6 100%)'    },
  'Sunflower Oil':   { emoji: '🫙', bg: 'linear-gradient(135deg,#0c4a6e 0%,#075985 50%,#0369a1 100%)'    },
  'Mustard Oil':     { emoji: '🫙', bg: 'linear-gradient(135deg,#1e3a5f 0%,#1e40af 50%,#1d4ed8 100%)'    },
  'Sugar':           { emoji: '🍬', bg: 'linear-gradient(135deg,#064e3b 0%,#065f46 50%,#047857 100%)'    },
  'Salt (Iodized)':  { emoji: '🧂', bg: 'linear-gradient(135deg,#0f172a 0%,#1e293b 50%,#334155 100%)'    },
  'Turmeric Powder': { emoji: '🌿', bg: 'linear-gradient(135deg,#7c2d12 0%,#9a3412 50%,#c2410c 100%)'    },
  'Red Chilli':      { emoji: '🌶️', bg: 'linear-gradient(135deg,#450a0a 0%,#7f1d1d 50%,#991b1b 100%)'    },
  'Coriander Pwd':   { emoji: '🌿', bg: 'linear-gradient(135deg,#14532d 0%,#166534 50%,#15803d 100%)'    },
  'Amul Butter':     { emoji: '🧈', bg: 'linear-gradient(135deg,#1e3a8a 0%,#1d4ed8 50%,#2563eb 100%)'    },
  'Aashirvaad Atta': { emoji: '🌾', bg: 'linear-gradient(135deg,#451a03 0%,#78350f 50%,#92400e 100%)'    },
  'Masoor Dal':      { emoji: '🫘', bg: 'linear-gradient(135deg,#3b0764 0%,#6b21a8 50%,#7c3aed 100%)'    },
  'Groundnut Oil':   { emoji: '🫙', bg: 'linear-gradient(135deg,#0c4a6e 0%,#0369a1 50%,#0284c7 100%)'    },
  'Desi Ghee':       { emoji: '🥛', bg: 'linear-gradient(135deg,#1e3a8a 0%,#1e40af 50%,#2563eb 100%)'    },
};

const ProductCard = ({ product, onAddToCart }) => {
  const [hovered, setHovered] = useState(false);
  const [adding, setAdding] = useState(false);

  const stockPct   = (product.stock / product.maxStock) * 100;
  const isCritical = product.stock > 0 && product.stock < 10;
  const isLow      = !isCritical && stockPct < 25;
  const isOOS      = product.stock === 0;
  const theme      = CAT[product.category] || CAT.Grains;
  const art        = PRODUCT_ART[product.name] || { emoji: '📦', bg: 'linear-gradient(135deg,#1e293b,#334155)' };
  const stockColor = isCritical ? '#ef4444' : isLow ? '#f59e0b' : '#10b981';

  const handleAdd = () => {
    if (isOOS || adding) return;
    setAdding(true);
    onAddToCart(product);
    setTimeout(() => setAdding(false), 600);
  };

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: 'relative',
        borderRadius: 18,
        overflow: 'hidden',
        background: '#0d1628',
        border: hovered
          ? `1.5px solid ${theme.glow.replace('0.4', '0.8')}`
          : isCritical
            ? '1.5px solid rgba(239,68,68,0.4)'
            : '1.5px solid rgba(255,255,255,0.07)',
        boxShadow: hovered
          ? `0 20px 48px rgba(0,0,0,0.6), 0 0 0 1px ${theme.glow.replace('0.4','0.3')}, inset 0 1px 0 rgba(255,255,255,0.08)`
          : '0 2px 12px rgba(0,0,0,0.4)',
        transform: hovered ? 'translateY(-6px) scale(1.02)' : 'translateY(0) scale(1)',
        transition: 'all 0.28s cubic-bezier(0.34, 1.56, 0.64, 1)',
        cursor: 'default',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* ── Image / illustration area ── */}
      <div style={{
        height: 100,
        background: art.bg,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden',
        flexShrink: 0,
      }}>
        {/* Shimmer overlay on hover */}
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(135deg, rgba(255,255,255,0.05) 0%, transparent 60%)',
          opacity: hovered ? 1 : 0,
          transition: 'opacity 0.3s',
        }} />
        {/* Radial glow */}
        <div style={{
          position: 'absolute', inset: 0,
          background: `radial-gradient(circle at 70% 30%, ${theme.glow.replace('0.4','0.25')}, transparent 70%)`,
        }} />
        {/* Emoji illustration */}
        <span style={{
          fontSize: 52,
          position: 'relative', zIndex: 1,
          filter: 'drop-shadow(0 4px 12px rgba(0,0,0,0.5))',
          transform: hovered ? 'scale(1.15) rotate(-3deg)' : 'scale(1) rotate(0deg)',
          transition: 'transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
          display: 'block',
          lineHeight: 1,
        }}>
          {art.emoji}
        </span>

        {/* Stock badge top-right */}
        {!isOOS && isCritical && (
          <div style={{
            position: 'absolute', top: 8, right: 8, zIndex: 2,
            display: 'flex', alignItems: 'center', gap: 3,
            padding: '3px 7px', borderRadius: 20,
            fontSize: 9, fontWeight: 900, letterSpacing: '0.06em',
            background: 'rgba(0,0,0,0.7)', color: '#fca5a5',
            border: '1px solid rgba(239,68,68,0.6)',
            backdropFilter: 'blur(4px)',
          }}>
            <AlertTriangle size={8} /> CRITICAL
          </div>
        )}
        {!isOOS && isLow && !isCritical && (
          <div style={{
            position: 'absolute', top: 8, right: 8, zIndex: 2,
            padding: '3px 7px', borderRadius: 20,
            fontSize: 9, fontWeight: 900,
            background: 'rgba(0,0,0,0.7)', color: '#fcd34d',
            border: '1px solid rgba(245,158,11,0.5)',
            backdropFilter: 'blur(4px)',
          }}>
            LOW STOCK
          </div>
        )}
        {isOOS && (
          <div style={{
            position: 'absolute', inset: 0, zIndex: 2,
            background: 'rgba(0,0,0,0.65)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            backdropFilter: 'blur(2px)',
          }}>
            <span style={{ fontSize: 10, fontWeight: 800, color: '#94a3b8', letterSpacing: '0.1em' }}>OUT OF STOCK</span>
          </div>
        )}
      </div>

      {/* ── Card body ── */}
      <div style={{ padding: '12px 13px 13px', display: 'flex', flexDirection: 'column', flex: 1 }}>
        {/* Category chip */}
        <div style={{
          display: 'inline-flex', alignItems: 'center',
          padding: '2px 8px', borderRadius: 20, marginBottom: 7,
          width: 'fit-content',
          background: `${theme.from}20`,
          border: `1px solid ${theme.glow.replace('0.4','0.35')}`,
        }}>
          <span style={{ fontSize: 9, fontWeight: 800, color: theme.text, letterSpacing: '0.07em', textTransform: 'uppercase' }}>
            {product.category}
          </span>
        </div>

        {/* Name */}
        <p style={{
          fontSize: 13, fontWeight: 700, color: '#f1f5f9',
          lineHeight: 1.25, marginBottom: 6,
          overflow: 'hidden', display: '-webkit-box',
          WebkitLineClamp: 2, WebkitBoxOrient: 'vertical',
        }}>
          {product.name}
        </p>

        {/* Price */}
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 1, marginBottom: 10 }}>
          <span style={{ fontSize: 20, fontWeight: 900, color: theme.text, lineHeight: 1 }}>₹{product.price}</span>
          <span style={{ fontSize: 10, color: '#475569', marginLeft: 2 }}>/{product.unit}</span>
        </div>

        {/* Stock bar */}
        <div style={{ marginBottom: 12 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5, alignItems: 'center' }}>
            <span style={{ fontSize: 9, fontWeight: 700, color: '#475569', letterSpacing: '0.06em', textTransform: 'uppercase' }}>Stock</span>
            <span style={{ fontSize: 10, fontWeight: 800, color: stockColor }}>
              {isOOS ? '—' : `${product.stock} ${product.unit}`}
            </span>
          </div>
          <div style={{
            height: 5, borderRadius: 10, overflow: 'hidden',
            background: 'rgba(255,255,255,0.06)',
            boxShadow: 'inset 0 1px 3px rgba(0,0,0,0.4)',
          }}>
            <div style={{
              height: '100%', borderRadius: 10,
              width: `${Math.min(100, Math.max(0, stockPct))}%`,
              background: isCritical
                ? 'linear-gradient(90deg, #b91c1c, #ef4444)'
                : isLow
                  ? 'linear-gradient(90deg, #b45309, #f59e0b)'
                  : `linear-gradient(90deg, ${theme.from}, ${theme.to})`,
              boxShadow: `0 0 8px ${stockColor}60`,
              transition: 'width 0.6s ease',
            }} />
          </div>
        </div>

        {/* Add to cart button */}
        <button
          onClick={handleAdd}
          disabled={isOOS}
          style={{
            width: '100%', padding: '9px 0', borderRadius: 12,
            border: 'none', cursor: isOOS ? 'not-allowed' : 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
            fontSize: 12, fontWeight: 800, letterSpacing: '0.03em',
            background: isOOS
              ? 'rgba(30,41,59,0.5)'
              : adding
                ? 'linear-gradient(135deg, #10b981, #059669)'
                : `linear-gradient(135deg, ${theme.from}, ${theme.to})`,
            color: isOOS ? '#334155' : '#fff',
            boxShadow: isOOS ? 'none' : `0 4px 16px ${theme.glow}`,
            transform: adding ? 'scale(0.97)' : 'scale(1)',
            transition: 'all 0.2s ease',
            marginTop: 'auto',
          }}
        >
          {adding ? (
            '✓ Added!'
          ) : (
            <><ShoppingCart size={13} /> {isOOS ? 'Unavailable' : 'Add to Cart'}</>
          )}
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
