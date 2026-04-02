import { useApp } from '../context/AppContext';
import { getRecentTransactions, formatCurrency, formatDate } from '../utils/calculations';
import { CATEGORY_COLORS } from '../data/mockData';
import { ArrowUpRight, ArrowDownRight, ArrowRight } from 'lucide-react';

export default function RecentTransactions() {
  const { state, dispatch } = useApp();
  const recent = getRecentTransactions(state.transactions, 5);

  return (
    <div className="card p-5" style={{ animation: 'fadeUp 0.5s 0.35s ease both' }}>
      <div className="flex items-center justify-between mb-5">
        <div>
          <h3 className="font-semibold" style={{ fontFamily: 'Syne', color: 'var(--text-primary)' }}>
            Recent Transactions
          </h3>
          <p className="text-xs mt-0.5" style={{ color: 'var(--text-secondary)' }}>Last 5 entries</p>
        </div>
        <button
          className="flex items-center gap-1 text-xs font-medium transition-opacity hover:opacity-70"
          style={{ color: 'var(--accent)' }}
          onClick={() => dispatch({ type: 'SET_PAGE', payload: 'transactions' })}
        >
          View all
          <ArrowRight size={12} />
        </button>
      </div>

      {recent.length === 0 ? (
        <div className="text-center py-8">
          <p style={{ color: 'var(--text-secondary)' }} className="text-sm">No transactions yet</p>
        </div>
      ) : (
        <div className="space-y-1">
          {recent.map((t) => (
            <div key={t.id} className="table-row flex items-center gap-3 py-3 px-2 rounded-lg">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                style={{ background: `${CATEGORY_COLORS[t.category]}18` }}
              >
                {t.type === 'income' ? (
                  <ArrowUpRight size={15} style={{ color: 'var(--success)' }} />
                ) : (
                  <ArrowDownRight size={15} style={{ color: 'var(--danger)' }} />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate" style={{ color: 'var(--text-primary)' }}>
                  {t.description}
                </p>
                <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                  {t.category} · {formatDate(t.date)}
                </p>
              </div>
              <span
                className="stat-number text-sm font-semibold flex-shrink-0"
                style={{ color: t.type === 'income' ? 'var(--success)' : 'var(--danger)' }}
              >
                {t.type === 'income' ? '+' : '-'}{formatCurrency(t.amount)}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
