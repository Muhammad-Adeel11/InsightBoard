import {
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
} from 'recharts';
import { formatCurrency } from '../utils/aggregate.js';

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload || !payload.length) return null;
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
      <p style={{ fontSize: 12.5, fontWeight: 700, marginBottom: 4, color: '#12141c' }}>{label}</p>
      <p style={{ fontSize: 13, color: '#4f46e5', fontWeight: 600 }}>
        Revenue: {formatCurrency(payload[0].value)}
      </p>
    </div>
  );
};

const RevenueChart = ({ data }) => {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={data} margin={{ top: 8, right: 12, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#eef0f5" vertical={false} />
        <XAxis
          dataKey="label"
          tick={{ fontSize: 12, fill: '#8b93a3' }}
          axisLine={{ stroke: '#e6e9f0' }}
          tickLine={false}
          minTickGap={24}
        />
        <YAxis
          tick={{ fontSize: 12, fill: '#8b93a3' }}
          axisLine={false}
          tickLine={false}
          tickFormatter={(value) => `$${Math.round(value / 1000)}k`}
          width={48}
        />
        <Tooltip content={<CustomTooltip />} />
        <Legend wrapperStyle={{ fontSize: 12.5 }} />
        <Line
          type="monotone"
          dataKey="revenue"
          name="Revenue"
          stroke="#4f46e5"
          strokeWidth={2.5}
          dot={false}
          activeDot={{ r: 5 }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
};

export default RevenueChart;
