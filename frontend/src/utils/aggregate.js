// Pure helper functions that turn the raw { date, category, revenue, orders }
// records from the backend into the numbers and chart-ready arrays the UI
// needs. Kept separate from components so the logic is easy to read/test.

export const DATE_FILTERS = [
  { label: 'Last 7 Days', value: 7 },
  { label: 'Last 30 Days', value: 30 },
  { label: 'Last 90 Days', value: 90 },
  { label: 'All Time', value: 'all' },
];

export function getUniqueSortedDates(sales) {
  const unique = Array.from(new Set(sales.map((s) => s.date)));
  return unique.sort();
}

// Returns the slice of calendar dates that belong to the selected filter.
export function selectDatesForFilter(uniqueDates, filterValue) {
  if (filterValue === 'all') return uniqueDates;
  return uniqueDates.slice(-filterValue);
}

function formatShortDate(dateStr) {
  const date = new Date(`${dateStr}T00:00:00`);
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

// Aggregates a list of sales records into everything the dashboard displays.
export function aggregateSales(salesSubset) {
  let totalRevenue = 0;
  let totalOrders = 0;

  const byDate = new Map();
  const byCategory = new Map();

  salesSubset.forEach(({ date, category, revenue, orders }) => {
    totalRevenue += revenue;
    totalOrders += orders;

    if (!byDate.has(date)) byDate.set(date, { date, revenue: 0, orders: 0 });
    const dateEntry = byDate.get(date);
    dateEntry.revenue += revenue;
    dateEntry.orders += orders;

    if (!byCategory.has(category)) byCategory.set(category, { category, revenue: 0, orders: 0 });
    const categoryEntry = byCategory.get(category);
    categoryEntry.revenue += revenue;
    categoryEntry.orders += orders;
  });

  const revenueOverTime = Array.from(byDate.values())
    .sort((a, b) => (a.date > b.date ? 1 : -1))
    .map((entry) => ({ ...entry, label: formatShortDate(entry.date) }));

  const categoryBreakdown = Array.from(byCategory.values()).sort((a, b) => b.revenue - a.revenue);

  const distribution = categoryBreakdown.map((entry) => ({
    ...entry,
    percent: totalRevenue > 0 ? (entry.revenue / totalRevenue) * 100 : 0,
  }));

  const bestCategory = categoryBreakdown.length > 0 ? categoryBreakdown[0].category : '—';
  const avgOrderValue = totalOrders > 0 ? totalRevenue / totalOrders : 0;

  return {
    totalRevenue,
    totalOrders,
    avgOrderValue,
    bestCategory,
    revenueOverTime,
    categoryBreakdown,
    distribution,
  };
}

// Computes the current period's stats plus, when possible, the immediately
// preceding period of equal length (used for the "vs previous period"
// change shown on stat cards).
export function buildDashboardStats(sales, filterValue) {
  const uniqueDates = getUniqueSortedDates(sales);
  const currentDates = selectDatesForFilter(uniqueDates, filterValue);
  const currentSet = new Set(currentDates);
  const currentSales = sales.filter((s) => currentSet.has(s.date));
  const current = aggregateSales(currentSales);

  let previous = null;

  if (filterValue !== 'all') {
    const endIndex = uniqueDates.length - currentDates.length;
    const startIndex = Math.max(0, endIndex - filterValue);
    const previousDates = uniqueDates.slice(startIndex, endIndex);

    if (previousDates.length > 0) {
      const previousSet = new Set(previousDates);
      const previousSales = sales.filter((s) => previousSet.has(s.date));
      previous = aggregateSales(previousSales);
    }
  }

  return {
    current,
    previous,
    rangeStart: currentDates[0],
    rangeEnd: currentDates[currentDates.length - 1],
  };
}

// Percentage change from `previous` to `current`. Returns null when a
// comparison isn't meaningful (no previous period, or previous was 0).
export function percentChange(current, previous) {
  if (previous === null || previous === undefined || previous === 0) return null;
  return ((current - previous) / previous) * 100;
}

export function formatCurrency(value) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value || 0);
}

export function formatNumber(value) {
  return new Intl.NumberFormat('en-US').format(value || 0);
}
