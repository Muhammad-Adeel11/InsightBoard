import { ResponsiveContainer, BarChart, Bar, CartesianGrid, XAxis, YAxis, Tooltip, Cell } from 'recharts';
import { formatCurrency } from '../utils/aggregate.js';

const COLORS = [
  'var(--chart-color-1)',
  'var(--chart-color-2)',
  'var(--chart-color-3)',
  'var(--chart-color-4)',
  'var(--chart-color-5)',
  'var(--chart-color-6)',
];

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload || !payload.length) return null;
  const entry = payload[0].payload;
  return (
    <div
      style={{
        background: '#ffffff',
        border: '1px solid #e6e9f0',
        borderRadius: 10,
        padding: '10px 14px',
        boxShadow: '0 4px 16px -4px rgba(17, 20, 30, 0.14)',
      }}
    >
      <p style={{ fontSize: 12.5, fontWeight: 700, marginBottom: 4, color: '#12141c' }}>{entry.category}</p>
      <p style={{ fontSize: 13, color: '#4f46e5', fontWeight: 600 }}>{formatCurrency(entry.revenue)}</p>
    </div>
  );
};

const CategoryChart = ({ data }) => {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }} barCategoryGap="28%">
        <CartesianGrid strokeDasharray="3 3" stroke="#eef0f5" vertical={false} />
        <XAxis
          dataKey="category"
          tick={{ fontSize: 11, fill: '#8b93a3' }}
          axisLine={{ stroke: '#e6e9f0' }}
          tickLine={false}
          interval={0}
          angle={-20}
          textAnchor="end"
          height={56}
        />
        <YAxis
          tick={{ fontSize: 12, fill: '#8b93a3' }}
          axisLine={false}
          tickLine={false}
          tickFormatter={(value) => `$${Math.round(value / 1000)}k`}
          width={48}
        />
        <Tooltip content={<CustomTooltip />} cursor={{ fill: '#f4f6fb' }} />
        <Bar dataKey="revenue" name="Revenue" radius={[6, 6, 0, 0]} maxBarSize={44}>
          {data.map((entry, index) => (
            <Cell key={entry.category} fill={COLORS[index % COLORS.length]} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
};

export default CategoryChart;
