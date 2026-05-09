// ─── Sales Trend (Line Chart) ───────────────────────────────────────────────
export const salesTrendData = [
  { month: 'Jan', revenue: 42000, orders: 320 },
  { month: 'Feb', revenue: 51000, orders: 385 },
  { month: 'Mar', revenue: 47500, orders: 360 },
  { month: 'Apr', revenue: 63000, orders: 480 },
  { month: 'May', revenue: 58000, orders: 445 },
  { month: 'Jun', revenue: 72000, orders: 530 },
  { month: 'Jul', revenue: 69000, orders: 510 },
  { month: 'Aug', revenue: 81000, orders: 620 },
  { month: 'Sep', revenue: 76000, orders: 580 },
  { month: 'Oct', revenue: 91000, orders: 690 },
  { month: 'Nov', revenue: 88000, orders: 670 },
  { month: 'Dec', revenue: 104000, orders: 790 },
];

// ─── Top Products (Bar Chart) ────────────────────────────────────────────────
export const topProductsData = [
  { product: 'Rice', sales: 12400, revenue: 62000 },
  { product: 'Wheat', sales: 9800, revenue: 48500 },
  { product: 'Sugar', sales: 8100, revenue: 38200 },
  { product: 'Dal', sales: 7300, revenue: 31400 },
  { product: 'Oil', sales: 6500, revenue: 29800 },
  { product: 'Salt', sales: 5900, revenue: 14300 },
];

// ─── Customer Credit (Pie Chart) ─────────────────────────────────────────────
export const creditDistributionData = [
  { name: 'Paid On-Time', value: 58, color: '#10b981' },
  { name: 'Pending (≤30 days)', value: 24, color: '#06b6d4' },
  { name: 'Overdue (>30 days)', value: 11, color: '#f59e0b' },
  { name: 'Defaulted', value: 7, color: '#ef4444' },
];

// ─── Recent Transactions ──────────────────────────────────────────────────────
export const recentTransactions = [
  { id: 'TXN-001', customer: 'Ravi Sharma', product: 'Rice (50kg)', amount: 2800, status: 'Completed', date: '2026-05-08' },
  { id: 'TXN-002', customer: 'Anita Patel', product: 'Wheat Flour', amount: 1450, status: 'Pending', date: '2026-05-08' },
  { id: 'TXN-003', customer: 'Suresh Kumar', product: 'Sunflower Oil', amount: 3200, status: 'Completed', date: '2026-05-07' },
  { id: 'TXN-004', customer: 'Meena Devi', product: 'Sugar (25kg)', amount: 1100, status: 'Completed', date: '2026-05-07' },
  { id: 'TXN-005', customer: 'Vikram Joshi', product: 'Toor Dal', amount: 1850, status: 'Failed', date: '2026-05-06' },
  { id: 'TXN-006', customer: 'Priya Singh', product: 'Mustard Oil', amount: 2100, status: 'Pending', date: '2026-05-06' },
  { id: 'TXN-007', customer: 'Ajay Verma', product: 'Rice (100kg)', amount: 5400, status: 'Completed', date: '2026-05-05' },
  { id: 'TXN-008', customer: 'Sunita Rao', product: 'Salt (10kg)', amount: 380, status: 'Completed', date: '2026-05-05' },
  { id: 'TXN-009', customer: 'Deepak Nair', product: 'Chana Dal', amount: 2250, status: 'Pending', date: '2026-05-04' },
  { id: 'TXN-010', customer: 'Kavitha Menon', product: 'Basmati Rice', amount: 4600, status: 'Completed', date: '2026-05-04' },
];

// ─── Smart Insights ───────────────────────────────────────────────────────────
export const insights = [
  {
    id: 1,
    icon: 'TrendingUp',
    color: 'cyan',
    title: 'Sales surged 18% this week',
    description: 'Revenue growth is outpacing the monthly average by 6 percentage points.',
    badge: 'Positive',
  },
  {
    id: 2,
    icon: 'Star',
    color: 'purple',
    title: 'Rice is the #1 selling product',
    description: 'Rice accounts for 31% of total sales volume this month.',
    badge: 'Top Pick',
  },
  {
    id: 3,
    icon: 'AlertTriangle',
    color: 'amber',
    title: '3 customers have overdue payments',
    description: 'Vikram Joshi, Meena Devi & 1 other are past 30-day credit limit.',
    badge: 'Action Required',
  },
  {
    id: 4,
    icon: 'Users',
    color: 'green',
    title: '12 new customers this month',
    description: 'Acquisition rate has increased by 24% compared to last month.',
    badge: 'Growth',
  },
  {
    id: 5,
    icon: 'Package',
    color: 'blue',
    title: 'Wheat stock running low',
    description: 'Current inventory will last approximately 8 more days at current sell rate.',
    badge: 'Restock Alert',
  },
];

// ─── Stat Card Summary Data ───────────────────────────────────────────────────
export const statCards = [
  {
    id: 1,
    title: 'Total Revenue',
    value: '₹8,42,500',
    change: '+14.2%',
    trend: 'up',
    icon: 'IndianRupee',
    gradient: 'from-cyan-500 to-blue-600',
    glowColor: 'rgba(6, 182, 212, 0.3)',
    period: 'vs last month',
  },
  {
    id: 2,
    title: 'Total Sales',
    value: '6,284',
    change: '+18.1%',
    trend: 'up',
    icon: 'ShoppingCart',
    gradient: 'from-violet-500 to-purple-700',
    glowColor: 'rgba(139, 92, 246, 0.3)',
    period: 'vs last month',
  },
  {
    id: 3,
    title: 'Active Customers',
    value: '1,047',
    change: '+24.0%',
    trend: 'up',
    icon: 'Users',
    gradient: 'from-emerald-400 to-teal-600',
    glowColor: 'rgba(16, 185, 129, 0.3)',
    period: 'vs last month',
  },
  {
    id: 4,
    title: 'Pending Credits',
    value: '₹92,400',
    change: '-6.5%',
    trend: 'down',
    icon: 'CreditCard',
    gradient: 'from-amber-400 to-orange-600',
    glowColor: 'rgba(245, 158, 11, 0.3)',
    period: 'vs last month',
  },
];
