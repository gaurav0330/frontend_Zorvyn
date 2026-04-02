import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { filterTransactions, formatCurrency, formatDate } from '../utils/calculations';
import { CATEGORIES, CATEGORY_COLORS } from '../data/mockData';
import AddTransactionModal from './AddTransactionModal';
import {
  Search, Filter, ArrowUpDown, Plus, Pencil, Trash2,
  ArrowUpRight, ArrowDownRight, ChevronUp, ChevronDown, Lock, Download,
} from 'lucide-react';

export default function TransactionTable() {
  const { state, dispatch } = useApp();
  const { transactions, filters, role } = state;
  const [showModal, setShowModal] = useState(false);
  const [editTx, setEditTx] = useState(null);
  const isAdmin = role === 'admin';

  const filtered = filterTransactions(transactions, filters);

  const setFilter = (payload) => dispatch({ type: 'SET_FILTER', payload });

  const handleSort = (field) => {
    if (filters.sortBy === field) {
      setFilter({ sortOrder: filters.sortOrder === 'asc' ? 'desc' : 'asc' });
    } else {
      setFilter({ sortBy: field, sortOrder: 'desc' });
    }
  };

  const exportCSV = () => {
    const headers = ['Date', 'Description', 'Category', 'Type', 'Amount'];
    const rows = filtered.map(t => [t.date, t.description, t.category, t.type, t.amount]);
    const csv = [headers, ...rows].map(r => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'finsight_transactions.csv';
    a.click();
  };

  const SortIcon = ({ field }) => {
    if (filters.sortBy !== field)
      return <ArrowUpDown size={12} style={{ color: 'var(--text-secondary)' }} />;
    return filters.sortOrder === 'asc'
      ? <ChevronUp size={12} style={{ color: 'var(--accent)' }} />
      : <ChevronDown size={12} style={{ color: 'var(--accent)' }} />;
  };

  return (
    <div className="space-y-4" style={{ animation: 'fadeUp 0.5s ease both' }}>
      {/* Controls */}
      <div className="card p-4">
        <div className="flex flex-wrap gap-3 items-center">
          {/* Search */}
          <div className="relative flex-1 min-w-[180px]">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2"
              style={{ color: 'var(--text-secondary)' }} />
            <input
              className="input-base pl-9"
              placeholder="Search transactions..."
              value={filters.search}
              onChange={e => setFilter({ search: e.target.value })}
            />
          </div>

          {/* Type Filter */}
          <select
            className="input-base w-auto"
            value={filters.type}
            onChange={e => setFilter({ type: e.target.value })}
          >
            <option value="all">All Types</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>

          {/* Category Filter */}
          <select
            className="input-base w-auto"
            value={filters.category}
            onChange={e => setFilter({ category: e.target.value })}
          >
            <option value="all">All Categories</option>
            {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
          </select>

          {/* Spacer */}
          <div className="flex-1" />

          {/* Export */}
          <button
            onClick={exportCSV}
            className="flex items-center gap-2 px-3 py-2 rounded-xl border text-sm font-medium transition-opacity hover:opacity-70"
            style={{ borderColor: 'var(--border)', color: 'var(--text-secondary)', background: 'transparent' }}
          >
            <Download size={14} />
            <span className="hidden sm:inline">Export</span>
          </button>

          {/* Add Button */}
          {isAdmin ? (
            <button
              className="btn-primary"
              onClick={() => { setEditTx(null); setShowModal(true); }}
            >
              <Plus size={16} />
              Add
            </button>
          ) : (
            <div
              className="flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium opacity-50 cursor-not-allowed border"
              style={{ borderColor: 'var(--border)', color: 'var(--text-secondary)' }}
              title="Admin only"
            >
              <Lock size={14} />
              Add
            </div>
          )}
        </div>
      </div>

      {/* Results count */}
      <p className="text-xs px-1" style={{ color: 'var(--text-secondary)' }}>
        Showing <strong style={{ color: 'var(--text-primary)' }}>{filtered.length}</strong> of {transactions.length} transactions
      </p>

      {/* Table */}
      <div className="card overflow-hidden">
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16">
            <div className="text-4xl mb-4">📭</div>
            <p className="font-medium" style={{ color: 'var(--text-primary)' }}>No transactions found</p>
            <p className="text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>
              Try adjusting your filters
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr style={{ borderBottom: '1px solid var(--border)' }}>
                  {[
                    { label: 'Date', field: 'date' },
                    { label: 'Description', field: 'description' },
                    { label: 'Category', field: 'category' },
                    { label: 'Type', field: 'type' },
                    { label: 'Amount', field: 'amount' },
                  ].map(({ label, field }) => (
                    <th
                      key={field}
                      className="text-left px-5 py-3 text-xs font-semibold uppercase tracking-wider cursor-pointer select-none"
                      style={{ color: 'var(--text-secondary)' }}
                      onClick={() => handleSort(field)}
                    >
                      <div className="flex items-center gap-1.5">
                        {label}
                        <SortIcon field={field} />
                      </div>
                    </th>
                  ))}
                  {isAdmin && (
                    <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wider text-right"
                      style={{ color: 'var(--text-secondary)' }}>
                      Actions
                    </th>
                  )}
                </tr>
              </thead>
              <tbody>
                {filtered.map((t) => (
                  <tr key={t.id} className="table-row">
                    <td className="px-5 py-3.5">
                      <span className="text-sm font-mono" style={{ color: 'var(--text-secondary)' }}>
                        {formatDate(t.date)}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 max-w-[200px]">
                      <span className="text-sm font-medium truncate block" style={{ color: 'var(--text-primary)' }}>
                        {t.description}
                      </span>
                    </td>
                    <td className="px-5 py-3.5">
                      <span
                        className="text-xs px-2 py-1 rounded-lg font-medium"
                        style={{
                          background: `${CATEGORY_COLORS[t.category] || '#6366f1'}18`,
                          color: CATEGORY_COLORS[t.category] || '#6366f1',
                        }}
                      >
                        {t.category}
                      </span>
                    </td>
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-1.5">
                        {t.type === 'income' ? (
                          <ArrowUpRight size={14} style={{ color: 'var(--success)' }} />
                        ) : (
                          <ArrowDownRight size={14} style={{ color: 'var(--danger)' }} />
                        )}
                        <span className={t.type === 'income' ? 'badge-income' : 'badge-expense'}>
                          {t.type}
                        </span>
                      </div>
                    </td>
                    <td className="px-5 py-3.5">
                      <span
                        className="stat-number text-sm font-semibold"
                        style={{ color: t.type === 'income' ? 'var(--success)' : 'var(--danger)' }}
                      >
                        {t.type === 'income' ? '+' : '-'}{formatCurrency(t.amount)}
                      </span>
                    </td>
                    {isAdmin && (
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-2 justify-end">
                          <button
                            className="p-1.5 rounded-lg transition-opacity hover:opacity-70"
                            style={{ color: 'var(--accent)', background: 'rgba(99,102,241,0.1)' }}
                            onClick={() => { setEditTx(t); setShowModal(true); }}
                          >
                            <Pencil size={13} />
                          </button>
                          <button
                            className="p-1.5 rounded-lg transition-opacity hover:opacity-70"
                            style={{ color: 'var(--danger)', background: 'rgba(239,68,68,0.1)' }}
                            onClick={() => {
                              if (confirm('Delete this transaction?'))
                                dispatch({ type: 'DELETE_TRANSACTION', payload: t.id });
                            }}
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {showModal && (
        <AddTransactionModal
          onClose={() => { setShowModal(false); setEditTx(null); }}
          editData={editTx}
        />
      )}
    </div>
  );
}
