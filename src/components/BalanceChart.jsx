import { useApp } from '../context/AppContext';
import { getMonthlyData, formatCurrency } from '../utils/calculations';
import {
  ResponsiveContainer, ComposedChart, Line, Bar, XAxis, YAxis,
  CartesianGrid, Tooltip, Legend, Area,
} from 'recharts';

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div
      className="rounded-xl px-4 py-3 border text-sm shadow-xl"
      style={{ background: 'var(--card)', borderColor: 'var(--border)' }}
    >
      <p className="font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>{label}</p>
      {payload.map((p) => (
        <div key={p.dataKey} className="flex items-center gap-2 mb-1">
          <span className="w-2 h-2 rounded-full" style={{ background: p.color }} />
          <span style={{ color: 'var(--text-secondary)' }} className="capitalize">{p.name}:</span>
          <span className="font-mono font-semibold" style={{ color: p.color }}>
            {formatCurrency(p.value)}
          </span>
        </div>
      ))}
    </div>
  );
};

export default function BalanceChart() {
  const { state } = useApp();
  const data = getMonthlyData(state.transactions);

  return (
    <div className="card p-5" style={{ animation: 'fadeUp 0.5s 0.2s ease both' }}>
      <div className="flex items-center justify-between mb-5">
        <div>
          <h3 className="font-semibold" style={{ fontFamily: 'Syne', color: 'var(--text-primary)' }}>
            Financial Overview
          </h3>
          <p className="text-xs mt-0.5" style={{ color: 'var(--text-secondary)' }}>
            Monthly income vs expenses & balance
          </p>
        </div>
        <div className="flex items-center gap-3 text-xs">
          {[
            { color: '#22c55e', label: 'Income' },
            { color: '#ef4444', label: 'Expense' },
            { color: '#6366f1', label: 'Balance' },
          ].map(({ color, label }) => (
            <div key={label} className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full" style={{ background: color }} />
              <span style={{ color: 'var(--text-secondary)' }}>{label}</span>
            </div>
          ))}
        </div>
      </div>
      <ResponsiveContainer width="100%" height={260}>
        <ComposedChart data={data} margin={{ top: 4, right: 4, left: -10, bottom: 0 }}>
          <CartesianGrid
            strokeDasharray="3 3"
            vertical={false}
            stroke="var(--border)"
          />
          <XAxis
            dataKey="month"
            tick={{ fontSize: 11, fill: 'var(--text-secondary)' }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fontSize: 11, fill: 'var(--text-secondary)' }}
            axisLine={false}
            tickLine={false}
            tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}K`}
          />
          <Tooltip content={<CustomTooltip />} />
          <Bar dataKey="income" fill="rgba(34,197,94,0.3)" radius={[4, 4, 0, 0]} name="Income" />
          <Bar dataKey="expense" fill="rgba(239,68,68,0.3)" radius={[4, 4, 0, 0]} name="Expense" />
          <Line
            type="monotone"
            dataKey="balance"
            stroke="#6366f1"
            strokeWidth={2.5}
            dot={{ r: 4, fill: '#6366f1', strokeWidth: 2, stroke: 'var(--card)' }}
            name="Balance"
          />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}
