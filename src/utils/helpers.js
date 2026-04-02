export function formatCurrency(amount) {
  if (amount >= 100000) {
    return `₹${(amount / 100000).toFixed(2)}L`
  }
  if (amount >= 1000) {
    return `₹${(amount / 1000).toFixed(1)}K`
  }
  return `₹${amount.toLocaleString('en-IN')}`
}

export function formatCurrencyFull(amount) {
  return `₹${amount.toLocaleString('en-IN')}`
}

export function formatDate(dateStr) {
  const d = new Date(dateStr)
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
}

export function formatDateShort(dateStr) {
  const d = new Date(dateStr)
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })
}

export function pct(value) {
  const sign = value >= 0 ? '+' : ''
  return `${sign}${value.toFixed(1)}%`
}

export function getCategoryIcon(category) {
  const icons = {
    'Food & Dining': '🍽️',
    'Shopping': '🛍️',
    'Transport': '🚗',
    'Entertainment': '🎬',
    'Healthcare': '🏥',
    'Utilities': '⚡',
    'Rent': '🏠',
    'Salary': '💼',
    'Freelance': '💻',
    'Investment': '📈',
    'Education': '📚',
    'Travel': '✈️',
  }
  return icons[category] || '💰'
}
