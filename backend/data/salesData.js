// Sample sales data generator.
//
// This keeps the backend intentionally simple: instead of a database, we
// generate a realistic-looking sales dataset once when the server starts,
// covering the last 120 days. Each record represents one category's sales
// for one day. The frontend requests this full dataset once and does its
// own filtering/aggregation based on the selected date range.

const CATEGORIES = [
  { name: 'Electronics', baseRevenue: 1800, avgOrderValue: 150, weekendFactor: 0.85 },
  { name: 'Clothing', baseRevenue: 900, avgOrderValue: 45, weekendFactor: 1.3 },
  { name: 'Home & Kitchen', baseRevenue: 700, avgOrderValue: 60, weekendFactor: 1.1 },
  { name: 'Sports & Outdoors', baseRevenue: 500, avgOrderValue: 55, weekendFactor: 1.2 },
  { name: 'Beauty & Personal Care', baseRevenue: 600, avgOrderValue: 30, weekendFactor: 1.15 },
  { name: 'Books', baseRevenue: 300, avgOrderValue: 18, weekendFactor: 0.95 },
];

const DAYS_OF_HISTORY = 120;

// Small seeded pseudo-random generator so the sample data looks the same
// on every server restart instead of changing randomly.
function createRng(seed) {
  let state = seed;
  return function next() {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

function formatDate(date) {
  return date.toISOString().slice(0, 10); // YYYY-MM-DD
}

function generateSales() {
  const rng = createRng(20240501);
  const sales = [];
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  for (let daysAgo = DAYS_OF_HISTORY - 1; daysAgo >= 0; daysAgo -= 1) {
    const date = new Date(today);
    date.setDate(date.getDate() - daysAgo);
    const dayOfWeek = date.getDay(); // 0 = Sunday, 6 = Saturday
    const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;

    // Slight upward trend as we approach "today" so the revenue line chart
    // has a believable growth story.
    const trendFactor = 1 + (DAYS_OF_HISTORY - 1 - daysAgo) * 0.0025;

    CATEGORIES.forEach((category) => {
      const noise = 0.7 + rng() * 0.6; // 0.7 - 1.3
      const weekendMultiplier = isWeekend ? category.weekendFactor : 1;

      const revenue = Math.round(category.baseRevenue * trendFactor * weekendMultiplier * noise);

      const orderNoise = 0.85 + rng() * 0.3; // 0.85 - 1.15
      const orders = Math.max(1, Math.round((revenue / category.avgOrderValue) * orderNoise));

      sales.push({
        date: formatDate(date),
        category: category.name,
        revenue,
        orders,
      });
    });
  }

  return sales;
}

const sales = generateSales();
const categories = CATEGORIES.map((c) => c.name);

module.exports = { sales, categories };
