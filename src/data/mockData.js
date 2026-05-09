// ─── Products ─────────────────────────────────────────────────────────────────
export const initialProducts = [
  { id: 1,  emoji: '🌾', name: 'Basmati Rice',    category: 'Grains',      price: 120,  unit: 'kg',  stock: 150, maxStock: 200 },
  { id: 2,  emoji: '🌾', name: 'Wheat Flour',     category: 'Grains',      price: 45,   unit: 'kg',  stock: 8,   maxStock: 100 },
  { id: 3,  emoji: '🫘', name: 'Toor Dal',        category: 'Pulses',      price: 140,  unit: 'kg',  stock: 60,  maxStock: 80  },
  { id: 4,  emoji: '🫘', name: 'Chana Dal',       category: 'Pulses',      price: 110,  unit: 'kg',  stock: 7,   maxStock: 80  },
  { id: 5,  emoji: '🧴', name: 'Sunflower Oil',   category: 'Oils',        price: 180,  unit: 'L',   stock: 45,  maxStock: 60  },
  { id: 6,  emoji: '🫙', name: 'Mustard Oil',     category: 'Oils',        price: 160,  unit: 'L',   stock: 6,   maxStock: 60  },
  { id: 7,  emoji: '🍬', name: 'Sugar',           category: 'Essentials',  price: 42,   unit: 'kg',  stock: 200, maxStock: 250 },
  { id: 8,  emoji: '🧂', name: 'Salt (Iodized)',  category: 'Essentials',  price: 20,   unit: 'kg',  stock: 5,   maxStock: 100 },
  { id: 9,  emoji: '🌿', name: 'Turmeric Powder', category: 'Spices',      price: 220,  unit: 'kg',  stock: 25,  maxStock: 40  },
  { id: 10, emoji: '🌶️', name: 'Red Chilli',      category: 'Spices',      price: 280,  unit: 'kg',  stock: 18,  maxStock: 40  },
  { id: 11, emoji: '🌿', name: 'Coriander Pwd',   category: 'Spices',      price: 190,  unit: 'kg',  stock: 9,   maxStock: 40  },
  { id: 12, emoji: '🧈', name: 'Amul Butter',     category: 'Dairy',       price: 56,   unit: 'pc',  stock: 30,  maxStock: 50  },
  { id: 13, emoji: '🌾', name: 'Aashirvaad Atta', category: 'Grains',      price: 380,  unit: 'bag', stock: 40,  maxStock: 60  },
  { id: 14, emoji: '🫘', name: 'Masoor Dal',      category: 'Pulses',      price: 100,  unit: 'kg',  stock: 55,  maxStock: 80  },
  { id: 15, emoji: '🧴', name: 'Groundnut Oil',   category: 'Oils',        price: 200,  unit: 'L',   stock: 20,  maxStock: 50  },
  { id: 16, emoji: '🥛', name: 'Desi Ghee',       category: 'Dairy',       price: 550,  unit: 'kg',  stock: 4,   maxStock: 20  },
];

// ─── Customers ────────────────────────────────────────────────────────────────
export const initialCustomers = [
  { id: 1,  name: 'Customer 1',  phone: '9876543201', creditLimit: 5000,  creditUsed: 1200, pendingDue: 1200 },
  { id: 2,  name: 'Customer 2',  phone: '9876543202', creditLimit: 8000,  creditUsed: 3400, pendingDue: 3400 },
  { id: 3,  name: 'Customer 3',  phone: '9876543203', creditLimit: 3000,  creditUsed: 0,    pendingDue: 0    },
  { id: 4,  name: 'Customer 4',  phone: '9876543204', creditLimit: 10000, creditUsed: 7800, pendingDue: 7800 },
  { id: 5,  name: 'Customer 5',  phone: '9876543205', creditLimit: 4000,  creditUsed: 900,  pendingDue: 900  },
  { id: 6,  name: 'Customer 6',  phone: '9876543206', creditLimit: 6000,  creditUsed: 2100, pendingDue: 2100 },
  { id: 7,  name: 'Customer 7',  phone: '9876543207', creditLimit: 5000,  creditUsed: 0,    pendingDue: 0    },
  { id: 8,  name: 'Customer 8',  phone: '9876543208', creditLimit: 7000,  creditUsed: 4500, pendingDue: 4500 },
  { id: 9,  name: 'Customer 9',  phone: '9876543209', creditLimit: 2000,  creditUsed: 1800, pendingDue: 1800 },
  { id: 10, name: 'Customer 10', phone: '9876543210', creditLimit: 9000,  creditUsed: 0,    pendingDue: 0    },
];

// ─── Initial Transactions ─────────────────────────────────────────────────────
export const initialTransactions = [
  { id: 'TXN-001', customer: 'Customer 1',  product: 'Basmati Rice (2kg)',    amount: 240,  paymentMethod: 'Cash',   status: 'Completed', date: '2026-05-09' },
  { id: 'TXN-002', customer: 'Customer 3',  product: 'Wheat Flour (5kg)',      amount: 225,  paymentMethod: 'UPI',    status: 'Completed', date: '2026-05-09' },
  { id: 'TXN-003', customer: 'Customer 2',  product: 'Sunflower Oil (2L)',     amount: 360,  paymentMethod: 'Card',   status: 'Completed', date: '2026-05-08' },
  { id: 'TXN-004', customer: 'Customer 5',  product: 'Toor Dal (1kg)',         amount: 140,  paymentMethod: 'Credit', status: 'Pending',   date: '2026-05-08' },
  { id: 'TXN-005', customer: 'Customer 4',  product: 'Sugar (10kg)',           amount: 420,  paymentMethod: 'Cash',   status: 'Completed', date: '2026-05-07' },
  { id: 'TXN-006', customer: 'Customer 6',  product: 'Mustard Oil (1L)',       amount: 160,  paymentMethod: 'UPI',    status: 'Completed', date: '2026-05-07' },
  { id: 'TXN-007', customer: 'Customer 7',  product: 'Aashirvaad Atta (1bag)', amount: 380,  paymentMethod: 'Cash',   status: 'Completed', date: '2026-05-06' },
  { id: 'TXN-008', customer: 'Customer 2',  product: 'Desi Ghee (500g)',       amount: 275,  paymentMethod: 'Card',   status: 'Completed', date: '2026-05-06' },
  { id: 'TXN-009', customer: 'Customer 8',  product: 'Turmeric Powder (1kg)',  amount: 220,  paymentMethod: 'UPI',    status: 'Completed', date: '2026-05-05' },
  { id: 'TXN-010', customer: 'Customer 10', product: 'Chana Dal (2kg)',        amount: 220,  paymentMethod: 'Credit', status: 'Pending',   date: '2026-05-05' },
  { id: 'TXN-011', customer: 'Customer 1',  product: 'Red Chilli (500g)',      amount: 140,  paymentMethod: 'Cash',   status: 'Completed', date: '2026-05-04' },
  { id: 'TXN-012', customer: 'Customer 9',  product: 'Amul Butter (2pc)',      amount: 112,  paymentMethod: 'UPI',    status: 'Failed',    date: '2026-05-04' },
];

// ─── Sales Trend Data ─────────────────────────────────────────────────────────
export const salesTrendData = [
  { day: 'Mon', cash: 3200, upi: 2800, card: 1500, credit: 800  },
  { day: 'Tue', cash: 2900, upi: 3400, card: 1800, credit: 1200 },
  { day: 'Wed', cash: 4100, upi: 2600, card: 2200, credit: 600  },
  { day: 'Thu', cash: 3800, upi: 3900, card: 1600, credit: 900  },
  { day: 'Fri', cash: 5200, upi: 4200, card: 2800, credit: 1400 },
  { day: 'Sat', cash: 6800, upi: 5100, card: 3200, credit: 1800 },
  { day: 'Sun', cash: 4500, upi: 3800, card: 2400, credit: 1100 },
];

export const monthlySalesData = [
  { month: 'Jan', revenue: 82000 }, { month: 'Feb', revenue: 91000 },
  { month: 'Mar', revenue: 78000 }, { month: 'Apr', revenue: 105000 },
  { month: 'May', revenue: 98000 }, { month: 'Jun', revenue: 120000 },
  { month: 'Jul', revenue: 112000 }, { month: 'Aug', revenue: 135000 },
  { month: 'Sep', revenue: 118000 }, { month: 'Oct', revenue: 142000 },
  { month: 'Nov', revenue: 138000 }, { month: 'Dec', revenue: 165000 },
];

// ─── Product Analytics ────────────────────────────────────────────────────────
export const productSalesData = [
  { name: 'Basmati Rice', sales: 420, revenue: 50400 },
  { name: 'Toor Dal',     sales: 310, revenue: 43400 },
  { name: 'Wheat Flour',  sales: 280, revenue: 12600 },
  { name: 'Sunflower Oil',sales: 240, revenue: 43200 },
  { name: 'Sugar',        sales: 380, revenue: 15960 },
  { name: 'Mustard Oil',  sales: 190, revenue: 30400 },
];

export const categorySalesData = [
  { name: 'Grains',     value: 38, color: '#06b6d4' },
  { name: 'Oils',       value: 24, color: '#8b5cf6' },
  { name: 'Pulses',     value: 18, color: '#10b981' },
  { name: 'Spices',     value: 12, color: '#f59e0b' },
  { name: 'Essentials', value: 5,  color: '#ef4444' },
  { name: 'Dairy',      value: 3,  color: '#3b82f6' },
];

// ─── Payment Analytics ────────────────────────────────────────────────────────
export const paymentData = [
  { name: 'Cash',   value: 38, amount: 124800, color: '#10b981' },
  { name: 'UPI',    value: 32, amount: 105600, color: '#06b6d4' },
  { name: 'Card',   value: 20, amount: 65400,  color: '#8b5cf6' },
  { name: 'Credit', value: 10, amount: 32200,  color: '#f59e0b' },
];

// ─── Stat Cards ───────────────────────────────────────────────────────────────
export const statCardsData = [
  { id: 1, title: 'Today\'s Revenue',   value: '₹28,400', change: '+12.4%', trend: 'up',   icon: 'IndianRupee', gradient: '#06b6d4,#2563eb', glow: 'rgba(6,182,212,0.3)'  },
  { id: 2, title: 'Orders Today',       value: '84',      change: '+8.1%',  trend: 'up',   icon: 'ShoppingCart',gradient: '#8b5cf6,#7c3aed', glow: 'rgba(139,92,246,0.3)' },
  { id: 3, title: 'Active Customers',   value: '10',      change: '+24%',   trend: 'up',   icon: 'Users',       gradient: '#10b981,#0d9488', glow: 'rgba(16,185,129,0.3)' },
  { id: 4, title: 'Pending Credits',    value: '₹22,700', change: '-5.2%',  trend: 'down', icon: 'CreditCard',  gradient: '#f59e0b,#ea580c', glow: 'rgba(245,158,11,0.3)' },
];

// ─── Insights ─────────────────────────────────────────────────────────────────
export const insightsData = [
  { id: 1, icon: 'TrendingUp',    color: 'cyan',   title: 'UPI payments up 32% this week',        desc: 'Digital payments are now the preferred method for 60% of customers.', badge: 'Trending'        },
  { id: 2, icon: 'Star',         color: 'purple', title: 'Basmati Rice is the #1 product today',  desc: 'Sold 42 units today — 18% above daily average.', badge: 'Top Seller'       },
  { id: 3, icon: 'AlertTriangle',color: 'amber',  title: '5 products are critically low in stock', desc: 'Wheat Flour, Chana Dal, Salt, Mustard Oil & Ghee need immediate restocking.', badge: 'Action Required' },
  { id: 4, icon: 'Users',        color: 'green',  title: 'Customer credits increased this month',  desc: 'Total outstanding credit is ₹22,700 — review overdue accounts.', badge: 'Alert'            },
  { id: 5, icon: 'Package',      color: 'blue',   title: 'Friday is your peak sales day',          desc: 'Average revenue on Fridays is 42% higher than other weekdays.', badge: 'Insight'          },
];
