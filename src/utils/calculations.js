import { CATEGORY_COLORS } from '../data/mockData';

export const formatCurrency = (amount, compact = false) => {
  if (compact && amount >= 100000) {
    return `₹${(amount / 100000).toFixed(1)}L`;
  }
  if (compact && amount >= 1000) {
    return `₹${(amount / 1000).toFixed(1)}K`;
  }
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};

export const formatDate = (dateStr) => {
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
};

export const getMonthLabel = (dateStr) => {
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-IN', { month: 'short', year: '2-digit' });
};

export const getTotalBalance = (transactions) => {
  return transactions.reduce((acc, t) => {
    return t.type === 'income' ? acc + t.amount : acc - t.amount;
  }, 0);
};

export const getTotalIncome = (transactions) => {
  return transactions.filter(t => t.type === 'income').reduce((acc, t) => acc + t.amount, 0);
};

export const getTotalExpenses = (transactions) => {
  return transactions.filter(t => t.type === 'expense').reduce((acc, t) => acc + t.amount, 0);
};

export const getMonthlyData = (transactions) => {
  const monthly = {};
  transactions.forEach(t => {
    const key = t.date.slice(0, 7); // YYYY-MM
    if (!monthly[key]) monthly[key] = { income: 0, expense: 0 };
    if (t.type === 'income') monthly[key].income += t.amount;
    else monthly[key].expense += t.amount;
  });

  const sorted = Object.keys(monthly).sort();
  let runningBalance = 0;

  return sorted.map(key => {
    runningBalance += monthly[key].income - monthly[key].expense;
    const [year, month] = key.split('-');
    const label = new Date(parseInt(year), parseInt(month) - 1).toLocaleDateString('en-IN', { month: 'short', year: '2-digit' });
    return {
      month: label,
      income: monthly[key].income,
      expense: monthly[key].expense,
      balance: runningBalance,
    };
  });
};

export const getCategoryBreakdown = (transactions) => {
  const expenses = transactions.filter(t => t.type === 'expense');
  const breakdown = {};
  expenses.forEach(t => {
    breakdown[t.category] = (breakdown[t.category] || 0) + t.amount;
  });

  return Object.entries(breakdown)
    .map(([name, value]) => ({ name, value, fill: CATEGORY_COLORS[name] || '#6366f1' }))
    .sort((a, b) => b.value - a.value);
};

export const getHighestSpendingCategory = (transactions) => {
  const breakdown = getCategoryBreakdown(transactions);
  return breakdown[0] || null;
};

export const getMonthlyComparison = (transactions) => {
  const monthly = getMonthlyData(transactions);
  if (monthly.length < 2) return null;
  const current = monthly[monthly.length - 1];
  const previous = monthly[monthly.length - 2];
  const expenseChange = ((current.expense - previous.expense) / previous.expense) * 100;
  const incomeChange = ((current.income - previous.income) / previous.income) * 100;
  return { current, previous, expenseChange, incomeChange };
};

export const getSavingsRate = (transactions) => {
  const income = getTotalIncome(transactions);
  const expenses = getTotalExpenses(transactions);
  if (income === 0) return 0;
  return ((income - expenses) / income) * 100;
};

export const getRecentTransactions = (transactions, count = 5) => {
  return [...transactions]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, count);
};

export const filterTransactions = (transactions, { search, type, category, sortBy, sortOrder }) => {
  let result = [...transactions];

  if (search) {
    const q = search.toLowerCase();
    result = result.filter(t =>
      t.description.toLowerCase().includes(q) ||
      t.category.toLowerCase().includes(q)
    );
  }

  if (type && type !== 'all') {
    result = result.filter(t => t.type === type);
  }

  if (category && category !== 'all') {
    result = result.filter(t => t.category === category);
  }

  result.sort((a, b) => {
    let valA = a[sortBy];
    let valB = b[sortBy];
    if (sortBy === 'date') {
      valA = new Date(valA);
      valB = new Date(valB);
    }
    if (valA < valB) return sortOrder === 'asc' ? -1 : 1;
    if (valA > valB) return sortOrder === 'asc' ? 1 : -1;
    return 0;
  });

  return result;
};
