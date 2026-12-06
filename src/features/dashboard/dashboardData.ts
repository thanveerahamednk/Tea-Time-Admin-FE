// Preserve the network profiles from the existing demo dashboard.
export const demoYesterdayRevenue = 567900;
// Network-wide demo baseline; outlet-level history is not available yet.
export const demoYesterdayOrders = 34000;

export const hourlyOrders = [
  { hour: '06:00', cups: 1200 },
  { hour: '08:00', cups: 4100 },
  { hour: '10:00', cups: 2500 },
  { hour: '12:00', cups: 2200 },
  { hour: '14:00', cups: 1900 },
  { hour: '16:00', cups: 2800 },
  { hour: '18:00', cups: 4500 },
  { hour: '20:00', cups: 5350 },
  { hour: '22:00', cups: 4800 },
  { hour: '00:00', cups: 3100 },
  { hour: '02:00', cups: 1600 },
  { hour: '04:00', cups: 850 },
];

export const categorySales = [
  { name: 'Signature Karak & Teas', share: 58, revenue: 327200, color: '#f20e23' },
  { name: 'Fresh Parottas & Rolls', share: 22, revenue: 124100, color: '#ff8a00' },
  { name: 'Club Sandwiches & Burgers', share: 11, revenue: 62000, color: '#ffbf16' },
  { name: 'Iced Brews & Boba', share: 6, revenue: 33800, color: '#0798ed' },
  { name: 'Pastries & Samosas', share: 3, revenue: 16900, color: '#aa39ed' },
];

export const formatNumber = (value: number) => value.toLocaleString('en-US');
export const formatCompact = (value: number) =>
  value >= 1000 ? `${(value / 1000).toFixed(1)}k` : formatNumber(value);
