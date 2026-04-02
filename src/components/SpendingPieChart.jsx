import { useApp } from '../context/AppContext';
import { getCategoryBreakdown, formatCurrency } from '../utils/calculations';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from 'recharts';

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  const { name, value, fill } = payload[0].payload;
  return (
    <div
      className="rounded-xl px-4 py-3 border text-sm shadow-xl"
      style={{ background: 'var(--card)', borderColor: 'var(--border)' }}
    >
      <div className="flex items-center gap-2 mb-1">
        <span className="w-2.5 h-2.5 rounded-full" style={{ background: fill }} />
        <span className="font-semibold" style={{ color: 'var(--text-primary)' }}>{name}</span>
      </div>
      <span className="font-mono" style={{ color: 'var(--text-secondary)' }}>{formatCurrency(value)}</span>
    </div>
  );
};

export default function SpendingPieChart() {
  const { state } = useApp();
  const data = getCategoryBreakdown(state.transactions).slice(0, 7);
  const total = data.reduce((acc, d) => acc + d.value, 0);

  if (!data.length) {
    return (
      <div className="card p-5 flex flex-col items-center justify-center min-h-[300px]">
        <p style={{ color: 'var(--text-secondary)' }}>No expense data</p>
      </div>
    );
  }

  return (
    <div className="card p-5" style={{ animation: 'fadeUp 0.5s 0.3s ease both' }}>
      <div className="mb-4">
        <h3 className="font-semibold" style={{ fontFamily: 'Syne', color: 'var(--text-primary)' }}>
          Spending Breakdown
        </h3>
        <p className="text-xs mt-0.5" style={{ color: 'var(--text-secondary)' }}>
          By category
        </p>
      </div>

      <ResponsiveContainer width="100%" height={170}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={45}
            outerRadius={75}
            paddingAngle={3}
            dataKey="value"
          >
            {data.map((entry, i) => (
              <Cell key={i} fill={entry.fill} stroke="none" />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
        </PieChart>
      </ResponsiveContainer>

      <div className="space-y-2 mt-2">
        {data.slice(0, 5).map(({ name, value, fill }) => (
          <div key={name} className="flex items-center justify-between">
            <div className="flex items-center gap-2 min-w-0">
              <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: fill }} />
              <span className="text-xs truncate" style={{ color: 'var(--text-secondary)' }}>{name}</span>
            </div>
            <div className="flex items-center gap-2 flex-shrink-0">
              <div
                className="h-1.5 rounded-full"
                style={{ background: fill, width: `${(value / total) * 60}px`, opacity: 0.7, minWidth: 8 }}
              />
              <span className="text-xs font-mono font-medium" style={{ color: 'var(--text-primary)' }}>
                {((value / total) * 100).toFixed(0)}%
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
