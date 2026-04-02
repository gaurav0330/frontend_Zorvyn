import { useApp } from '../context/AppContext';
import {
  getHighestSpendingCategory, getMonthlyComparison, getSavingsRate,
  getCategoryBreakdown, formatCurrency, getTotalExpenses, getTotalIncome,
} from '../utils/calculations';
import { CATEGORY_COLORS } from '../data/mockData';
import {
  TrendingUp, TrendingDown, Target, Award, BarChart2,
  AlertTriangle, Star, Zap,
} from 'lucide-react';

export default function InsightCards() {
  const { state } = useApp();
  const { transactions } = state;

  const topCategory = getHighestSpendingCategory(transactions);
  const comparison = getMonthlyComparison(transactions);
  const savingsRate = getSavingsRate(transactions);
  const breakdown = getCategoryBreakdown(transactions);
  const totalExpenses = getTotalExpenses(transactions);
  const totalIncome = getTotalIncome(transactions);

  const insights = [
    {
      id: 'top-spend',
      icon: Award,
      title: 'Highest Spending Category',
      value: topCategory?.name || 'N/A',
      sub: topCategory ? `${formatCurrency(topCategory.value)} total spent` : 'No expense data',
      gradient: 'linear-gradient(135deg, #f59e0b22, #f59e0b05)',
      border: '#f59e0b',
      iconColor: '#f59e0b',
      detail: topCategory ? `${((topCategory.value / totalExpenses) * 100).toFixed(1)}% of total expenses` : '',
    },
    {
      id: 'savings-rate',
      icon: Target,
      title: 'Overall Savings Rate',
      value: `${savingsRate.toFixed(1)}%`,
      sub: savingsRate >= 30 ? '🎯 Excellent! Above 30%' : savingsRate >= 15 ? '📈 Good, aim for 30%+' : '⚠️ Below healthy threshold',
      gradient: savingsRate >= 30
        ? 'linear-gradient(135deg, #22c55e22, #22c55e05)'
        : savingsRate >= 15
        ? 'linear-gradient(135deg, #f59e0b22, #f59e0b05)'
        : 'linear-gradient(135deg, #ef444422, #ef444405)',
      border: savingsRate >= 30 ? '#22c55e' : savingsRate >= 15 ? '#f59e0b' : '#ef4444',
      iconColor: savingsRate >= 30 ? '#22c55e' : savingsRate >= 15 ? '#f59e0b' : '#ef4444',
      detail: `${formatCurrency(totalIncome - totalExpenses)} saved overall`,
    },
    {
      id: 'monthly-expenses',
      icon: comparison?.expenseChange < 0 ? TrendingDown : TrendingUp,
      title: 'Month-over-Month Expenses',
      value: comparison
        ? `${comparison.expenseChange > 0 ? '+' : ''}${comparison.expenseChange.toFixed(1)}%`
        : 'N/A',
      sub: comparison
        ? `${comparison.current.month}: ${formatCurrency(comparison.current.expense)}`
        : 'Need 2+ months of data',
      gradient: comparison?.expenseChange < 0
        ? 'linear-gradient(135deg, #22c55e22, #22c55e05)'
        : 'linear-gradient(135deg, #ef444422, #ef444405)',
      border: comparison?.expenseChange < 0 ? '#22c55e' : '#ef4444',
      iconColor: comparison?.expenseChange < 0 ? '#22c55e' : '#ef4444',
      detail: comparison
        ? `vs ${comparison.previous.month}: ${formatCurrency(comparison.previous.expense)}`
        : '',
    },
    {
      id: 'monthly-income',
      icon: comparison?.incomeChange > 0 ? TrendingUp : TrendingDown,
      title: 'Month-over-Month Income',
      value: comparison
        ? `${comparison.incomeChange > 0 ? '+' : ''}${comparison.incomeChange.toFixed(1)}%`
        : 'N/A',
      sub: comparison
        ? `${comparison.current.month}: ${formatCurrency(comparison.current.income)}`
        : 'Need 2+ months of data',
      gradient: comparison?.incomeChange > 0
        ? 'linear-gradient(135deg, #22c55e22, #22c55e05)'
        : 'linear-gradient(135deg, #ef444422, #ef444405)',
      border: comparison?.incomeChange > 0 ? '#22c55e' : '#ef4444',
      iconColor: comparison?.incomeChange > 0 ? '#22c55e' : '#ef4444',
      detail: comparison
        ? `vs ${comparison.previous.month}: ${formatCurrency(comparison.previous.income)}`
        : '',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Top Insights Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {insights.map(({ id, icon: Icon, title, value, sub, gradient, border, iconColor, detail }, i) => (
          <div
            key={id}
            className="card p-5"
            style={{
              background: gradient,
              borderColor: `${border}40`,
              animationDelay: `${i * 80}ms`,
              animation: 'fadeUp 0.5s ease both',
            }}
          >
            <div className="flex items-start gap-3">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: `${iconColor}20` }}
              >
                <Icon size={18} style={{ color: iconColor }} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold uppercase tracking-wider mb-1"
                  style={{ color: 'var(--text-secondary)' }}>
                  {title}
                </p>
                <p className="stat-number text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>
                  {value}
                </p>
                <p className="text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>{sub}</p>
                {detail && (
                  <p className="text-xs mt-1 font-medium" style={{ color: iconColor }}>{detail}</p>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Category Breakdown Table */}
      <div className="card p-5" style={{ animation: 'fadeUp 0.5s 0.4s ease both' }}>
        <div className="flex items-center gap-2 mb-5">
          <BarChart2 size={18} style={{ color: 'var(--accent)' }} />
          <h3 className="font-semibold" style={{ fontFamily: 'Syne', color: 'var(--text-primary)' }}>
            Full Category Breakdown
          </h3>
        </div>

        {breakdown.length === 0 ? (
          <p className="text-sm text-center py-6" style={{ color: 'var(--text-secondary)' }}>
            No expense data available
          </p>
        ) : (
          <div className="space-y-3">
            {breakdown.map(({ name, value, fill }) => {
              const pct = totalExpenses > 0 ? (value / totalExpenses) * 100 : 0;
              return (
                <div key={name}>
                  <div className="flex items-center justify-between mb-1.5">
                    <div className="flex items-center gap-2">
                      <span
                        className="w-2.5 h-2.5 rounded-full"
                        style={{ background: fill || CATEGORY_COLORS[name] }}
                      />
                      <span className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>
                        {name}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                        {pct.toFixed(1)}%
                      </span>
                      <span className="stat-number text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
                        {formatCurrency(value)}
                      </span>
                    </div>
                  </div>
                  <div
                    className="h-1.5 rounded-full overflow-hidden"
                    style={{ background: 'var(--border)' }}
                  >
                    <div
                      className="h-full rounded-full transition-all duration-700"
                      style={{ width: `${pct}%`, background: fill || CATEGORY_COLORS[name] }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Smart Observations */}
      <div className="card p-5" style={{ animation: 'fadeUp 0.5s 0.5s ease both' }}>
        <div className="flex items-center gap-2 mb-4">
          <Zap size={18} style={{ color: 'var(--accent)' }} />
          <h3 className="font-semibold" style={{ fontFamily: 'Syne', color: 'var(--text-primary)' }}>
            Smart Observations
          </h3>
        </div>
        <div className="space-y-3">
          {[
            savingsRate > 25
              ? { icon: Star, text: `Your savings rate of ${savingsRate.toFixed(1)}% is above the recommended 25%. Keep it up!`, color: '#22c55e' }
              : { icon: AlertTriangle, text: `Your savings rate is ${savingsRate.toFixed(1)}%. Financial experts recommend saving at least 25% of income.`, color: '#f59e0b' },
            topCategory
              ? { icon: BarChart2, text: `"${topCategory.name}" is your biggest expense at ${((topCategory.value / totalExpenses) * 100).toFixed(1)}% of total spending (${formatCurrency(topCategory.value)}).`, color: CATEGORY_COLORS[topCategory.name] }
              : null,
            breakdown.length >= 3
              ? { icon: TrendingUp, text: `Your spending is spread across ${breakdown.length} categories. Diversification helps identify where cuts can be made.`, color: '#6366f1' }
              : null,
            comparison?.expenseChange < -5
              ? { icon: TrendingDown, text: `Great job! Your expenses dropped by ${Math.abs(comparison.expenseChange).toFixed(1)}% this month compared to last.`, color: '#22c55e' }
              : comparison?.expenseChange > 15
              ? { icon: AlertTriangle, text: `Your expenses increased by ${comparison.expenseChange.toFixed(1)}% this month. Review your spending to identify areas to cut.`, color: '#ef4444' }
              : comparison
              ? { icon: TrendingUp, text: `Your expenses are relatively stable month-over-month (${comparison.expenseChange > 0 ? '+' : ''}${comparison.expenseChange.toFixed(1)}%).`, color: '#6366f1' }
              : null,
          ].filter(Boolean).map(({ icon: Icon, text, color }, i) => (
            <div
              key={i}
              className="flex gap-3 p-3 rounded-xl"
              style={{ background: `${color}0d`, border: `1px solid ${color}25` }}
            >
              <Icon size={16} style={{ color, flexShrink: 0, marginTop: 2 }} />
              <p className="text-sm leading-relaxed" style={{ color: 'var(--text-primary)' }}>{text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
