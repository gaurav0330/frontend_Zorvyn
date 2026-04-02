import { useApp } from '../context/AppContext';
import { Wallet, TrendingUp, TrendingDown, PiggyBank } from 'lucide-react';
import { formatCurrency, getTotalBalance, getTotalIncome, getTotalExpenses, getSavingsRate } from '../utils/calculations';

const cards = [
  {
    id: 'balance',
    label: 'Total Balance',
    icon: Wallet,
    getValue: (txns) => getTotalBalance(txns),
    color: '#6366f1',
    bg: 'rgba(99,102,241,0.1)',
    format: (v) => formatCurrency(v),
    sub: (v) => v >= 0 ? 'In the green 🎉' : 'Deficit zone',
    subColor: (v) => v >= 0 ? 'var(--success)' : 'var(--danger)',
  },
  {
    id: 'income',
    label: 'Total Income',
    icon: TrendingUp,
    getValue: (txns) => getTotalIncome(txns),
    color: '#22c55e',
    bg: 'rgba(34,197,94,0.1)',
    format: (v) => formatCurrency(v),
    sub: () => 'All sources combined',
    subColor: () => 'var(--text-secondary)',
  },
  {
    id: 'expenses',
    label: 'Total Expenses',
    icon: TrendingDown,
    getValue: (txns) => getTotalExpenses(txns),
    color: '#ef4444',
    bg: 'rgba(239,68,68,0.1)',
    format: (v) => formatCurrency(v),
    sub: () => 'All categories',
    subColor: () => 'var(--text-secondary)',
  },
  {
    id: 'savings',
    label: 'Savings Rate',
    icon: PiggyBank,
    getValue: (txns) => getSavingsRate(txns),
    color: '#f59e0b',
    bg: 'rgba(245,158,11,0.1)',
    format: (v) => `${v.toFixed(1)}%`,
    sub: (v) => v >= 30 ? 'Excellent savings!' : v >= 15 ? 'Good progress' : 'Needs attention',
    subColor: (v) => v >= 30 ? 'var(--success)' : v >= 15 ? '#f59e0b' : 'var(--danger)',
  },
];

export default function SummaryCards() {
  const { state } = useApp();
  const { transactions } = state;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      {cards.map(({ id, label, icon: Icon, getValue, color, bg, format, sub, subColor }, i) => {
        const value = getValue(transactions);
        return (
          <div
            key={id}
            className="card p-5"
            style={{ animationDelay: `${i * 80}ms`, animation: 'fadeUp 0.5s ease both' }}
          >
            <div className="flex items-center justify-between mb-4">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{ background: bg }}
              >
                <Icon size={18} style={{ color }} />
              </div>
            </div>
            <p
              className="text-xs font-semibold uppercase tracking-wider mb-1"
              style={{ color: 'var(--text-secondary)' }}
            >
              {label}
            </p>
            <p
              className="stat-number text-2xl font-bold mb-1"
              style={{ color: 'var(--text-primary)' }}
            >
              {format(value)}
            </p>
            <p className="text-xs font-medium" style={{ color: subColor(value) }}>
              {sub(value)}
            </p>
          </div>
        );
      })}
    </div>
  );
}
