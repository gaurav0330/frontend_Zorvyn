import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { CATEGORIES } from '../data/mockData';
import { X } from 'lucide-react';

const generateId = () => Math.random().toString(36).substr(2, 9);

const emptyForm = {
  description: '',
  amount: '',
  type: 'expense',
  category: 'Food & Dining',
  date: new Date().toISOString().slice(0, 10),
};

export default function AddTransactionModal({ onClose, editData = null }) {
  const { dispatch } = useApp();
  const [form, setForm] = useState(editData ? {
    ...editData,
    amount: String(editData.amount),
  } : emptyForm);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.description.trim()) e.description = 'Required';
    if (!form.amount || isNaN(Number(form.amount)) || Number(form.amount) <= 0)
      e.amount = 'Enter a valid positive amount';
    if (!form.date) e.date = 'Required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) return;
    const transaction = {
      ...form,
      amount: parseFloat(form.amount),
      id: editData ? editData.id : generateId(),
    };
    if (editData) {
      dispatch({ type: 'EDIT_TRANSACTION', payload: transaction });
    } else {
      dispatch({ type: 'ADD_TRANSACTION', payload: transaction });
    }
    onClose();
  };

  const set = (field, value) => {
    setForm(f => ({ ...f, [field]: value }));
    if (errors[field]) setErrors(e => ({ ...e, [field]: undefined }));
  };

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal-content">
        <div
          className="flex items-center justify-between px-6 pt-6 pb-4 border-b"
          style={{ borderColor: 'var(--border)' }}
        >
          <h2
            className="text-lg font-bold"
            style={{ fontFamily: 'Syne', color: 'var(--text-primary)' }}
          >
            {editData ? 'Edit Transaction' : 'Add Transaction'}
          </h2>
          <button
            onClick={onClose}
            className="p-2 rounded-lg transition-opacity hover:opacity-60"
            style={{ color: 'var(--text-secondary)' }}
          >
            <X size={18} />
          </button>
        </div>

        <div className="px-6 py-5 space-y-4">
          {/* Type Toggle */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider mb-2"
              style={{ color: 'var(--text-secondary)' }}>
              Type
            </label>
            <div
              className="flex rounded-xl overflow-hidden border"
              style={{ borderColor: 'var(--border)', background: 'var(--bg)' }}
            >
              {['income', 'expense'].map(t => (
                <button
                  key={t}
                  className="flex-1 py-2.5 text-sm font-semibold capitalize transition-all"
                  style={{
                    background: form.type === t
                      ? t === 'income' ? 'var(--success)' : 'var(--danger)'
                      : 'transparent',
                    color: form.type === t ? 'white' : 'var(--text-secondary)',
                  }}
                  onClick={() => set('type', t)}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider mb-2"
              style={{ color: 'var(--text-secondary)' }}>
              Description
            </label>
            <input
              className="input-base"
              placeholder="e.g. Monthly Salary"
              value={form.description}
              onChange={e => set('description', e.target.value)}
            />
            {errors.description && <p className="text-xs mt-1" style={{ color: 'var(--danger)' }}>{errors.description}</p>}
          </div>

          {/* Amount */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider mb-2"
              style={{ color: 'var(--text-secondary)' }}>
              Amount (₹)
            </label>
            <input
              className="input-base font-mono"
              type="number"
              min="0"
              placeholder="0"
              value={form.amount}
              onChange={e => set('amount', e.target.value)}
            />
            {errors.amount && <p className="text-xs mt-1" style={{ color: 'var(--danger)' }}>{errors.amount}</p>}
          </div>

          {/* Category & Date */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider mb-2"
                style={{ color: 'var(--text-secondary)' }}>
                Category
              </label>
              <select
                className="input-base"
                value={form.category}
                onChange={e => set('category', e.target.value)}
              >
                {CATEGORIES.map(c => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider mb-2"
                style={{ color: 'var(--text-secondary)' }}>
                Date
              </label>
              <input
                className="input-base"
                type="date"
                value={form.date}
                onChange={e => set('date', e.target.value)}
              />
              {errors.date && <p className="text-xs mt-1" style={{ color: 'var(--danger)' }}>{errors.date}</p>}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div
          className="flex items-center gap-3 px-6 pb-6 pt-2 border-t"
          style={{ borderColor: 'var(--border)' }}
        >
          <button
            onClick={onClose}
            className="flex-1 py-2.5 rounded-xl text-sm font-semibold border transition-opacity hover:opacity-70"
            style={{ borderColor: 'var(--border)', color: 'var(--text-secondary)', background: 'transparent' }}
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="btn-primary flex-1 justify-center py-2.5"
          >
            {editData ? 'Save Changes' : 'Add Transaction'}
          </button>
        </div>
      </div>
    </div>
  );
}
