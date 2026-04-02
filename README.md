# FinSight – Smart Finance Dashboard

A modern, responsive finance dashboard built with React + Vite + Tailwind CSS.

## 🚀 Quick Start

```bash
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

## 🏗️ Build for Production

```bash
npm run build
npm run preview
```

---

## ✨ Features

### Dashboard Overview
- **4 Summary Cards** – Total Balance, Income, Expenses, Savings Rate with contextual indicators
- **Composed Bar + Line Chart** – Monthly income vs expenses with running balance trend (Recharts)
- **Donut Pie Chart** – Top 7 spending categories with percentage breakdown
- **Recent Transactions** – Last 5 entries with quick-navigate to transactions page

### Transactions Section
- Full sortable/filterable transaction table
- **Search** by description or category
- **Filter** by type (Income/Expense) and category
- **Sort** by date, amount, description, category, type (asc/desc)
- **Add / Edit / Delete** transactions (Admin only)
- **Export to CSV** download

### Role-Based UI (Frontend Simulation)
| Role   | Capabilities |
|--------|-------------|
| Viewer | Read-only – can view all data, charts, insights |
| Admin  | Full access – add, edit, delete transactions |

Switch roles via the dropdown in the topbar. Add/Edit/Delete buttons are disabled for Viewer with a lock icon.

### Insights Section
- Highest spending category with percentage share
- Overall savings rate with health assessment
- Month-over-month expense and income comparison
- Full category breakdown with animated progress bars
- Smart observations panel with contextual tips

### Additional Features
- 🌙 **Dark / Light Mode** toggle (persisted to localStorage)
- 💾 **Data Persistence** – transactions and preferences saved in localStorage
- 📱 **Fully Responsive** – collapsible sidebar on mobile, stacked cards
- 📊 **Interactive Charts** with hover tooltips
- ⚡ **Smooth animations** using CSS keyframes

---

## 🏛️ Architecture & Design Decisions

### Tech Stack
| Tool | Purpose |
|------|---------|
| React 18 | UI framework |
| Vite | Build tool |
| Tailwind CSS | Utility-first styling |
| Recharts | Chart library |
| Lucide React | Icon set |
| CSS Variables | Theming (light/dark) |

### State Management
Uses **React Context API + useReducer** – a single `AppContext` holds:
- `transactions` – array of all transaction objects
- `filters` – search, type, category, sortBy, sortOrder
- `role` – "admin" | "viewer"
- `theme` – "dark" | "light"
- `activePage` – current page
- `sidebarOpen` – mobile sidebar state

State changes persist to `localStorage` automatically.

### Folder Structure
```
src/
├── context/
│   └── AppContext.jsx       # Global state (Context + Reducer)
├── data/
│   └── mockData.js          # 80+ mock transactions, categories, colors
├── utils/
│   └── calculations.js      # Pure functions for data processing
├── components/
│   ├── Sidebar.jsx
│   ├── Topbar.jsx
│   ├── SummaryCards.jsx
│   ├── BalanceChart.jsx
│   ├── SpendingPieChart.jsx
│   ├── RecentTransactions.jsx
│   ├── TransactionTable.jsx
│   ├── AddTransactionModal.jsx
│   └── InsightCards.jsx
├── pages/
│   ├── DashboardPage.jsx
│   ├── TransactionsPage.jsx
│   └── InsightsPage.jsx
├── App.jsx
├── main.jsx
└── index.css               # Global styles + CSS variables
```

### Design Decisions
- **CSS Variables for theming** – single source of truth for colors, enables instant dark/light switch
- **JetBrains Mono for numbers** – financial data reads cleaner with monospace
- **Syne Display font** – gives a modern SaaS feel for headings
- **No React Router** – single-page state-driven navigation reduces complexity
- **Pure utility functions** – all data logic in `calculations.js`, zero business logic in components

### Assumptions
- Currency is INR (₹)
- Months covered: Oct 2024 – Mar 2025 (6 months of mock data, 80+ transactions)
- No backend/API required – all data is client-side
- Roles are simulated on the frontend; no authentication

---

## 📊 Mock Data

Includes **80+ transactions** across 6 months covering 12 categories:
Food & Dining, Transport, Entertainment, Shopping, Healthcare, Utilities, Rent, Salary, Freelance, Investment, Education, Travel

---

## 🎨 Design System

| Element | Light | Dark |
|---------|-------|------|
| Background | #f8fafc | #070d1f |
| Card | #ffffff | #0f1629 |
| Border | #e2e8f0 | #1e2d4a |
| Accent | #6366f1 | #818cf8 |
| Success | #22c55e | #34d399 |
| Danger | #ef4444 | #f87171 |
