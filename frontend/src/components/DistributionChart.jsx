import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip, Legend } from 'recharts';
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
      <p style={{ fontSize: 13, color: '#4f46e5', fontWeight: 600 }}>
        {formatCurrency(entry.revenue)} · {entry.percent.toFixed(1)}%
      </p>
    </div>
  );
};

const renderLegend = (props) => {
  const { payload } = props;
  return (
    <ul style={{ listStyle: 'none', margin: '12px 0 0', padding: 0, display: 'flex', flexWrap: 'wrap', gap: '8px 16px', justifyContent: 'center' }}>
      {payload.map((entry) => (
        <li key={entry.value} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: '#5b6472' }}>
          <span style={{ width: 9, height: 9, borderRadius: '50%', background: entry.color, display: 'inline-block' }} />
          {entry.value}
        </li>
      ))}
    </ul>
  );
};

const DistributionChart = ({ data }) => {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <PieChart margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
        <Pie
          data={data}
          dataKey="revenue"
          nameKey="category"
          innerRadius="55%"
          outerRadius="80%"
          paddingAngle={2}
        >
          {data.map((entry, index) => (
            <Cell key={entry.category} fill={COLORS[index % COLORS.length]} stroke="#ffffff" strokeWidth={2} />
          ))}
        </Pie>
        <Tooltip content={<CustomTooltip />} />
        <Legend content={renderLegend} />
      </PieChart>
    </ResponsiveContainer>
  );
};

export default DistributionChart;
