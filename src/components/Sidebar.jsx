import { useApp } from '../context/AppContext';
import { LayoutDashboard, ArrowLeftRight, Lightbulb, Moon, Sun, X, TrendingUp } from 'lucide-react';

const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'transactions', label: 'Transactions', icon: ArrowLeftRight },
  { id: 'insights', label: 'Insights', icon: Lightbulb },
];

export default function Sidebar() {
  const { state, dispatch } = useApp();
  const { activePage, theme, sidebarOpen } = state;

  const toggleTheme = () =>
    dispatch({ type: 'SET_THEME', payload: theme === 'dark' ? 'light' : 'dark' });

  return (
    <>
      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-30 lg:hidden"
          onClick={() => dispatch({ type: 'TOGGLE_SIDEBAR' })}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed top-0 left-0 h-full z-40 flex flex-col
          w-60 border-r transition-transform duration-300
          lg:translate-x-0 lg:static lg:z-auto
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
        `}
        style={{
          background: 'var(--sidebar-bg)',
          borderColor: 'var(--border)',
        }}
      >
        {/* Logo */}
        <div className="flex items-center justify-between px-5 py-5">
          <div className="flex items-center gap-2.5">
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center"
              style={{ background: 'var(--accent)' }}
            >
              <TrendingUp size={16} color="white" strokeWidth={2.5} />
            </div>
            <span
              className="text-lg font-bold tracking-tight"
              style={{ fontFamily: 'Syne', color: 'var(--text-primary)' }}
            >
              FinSight
            </span>
          </div>
          <button
            className="lg:hidden p-1 rounded"
            style={{ color: 'var(--text-secondary)' }}
            onClick={() => dispatch({ type: 'TOGGLE_SIDEBAR' })}
          >
            <X size={18} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 py-2 space-y-1">
          <p
            className="px-3 mb-3 text-xs font-semibold uppercase tracking-widest"
            style={{ color: 'var(--text-secondary)' }}
          >
            Menu
          </p>
          {navItems.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              className={`nav-item w-full text-left ${activePage === id ? 'active' : ''}`}
              onClick={() => dispatch({ type: 'SET_PAGE', payload: id })}
            >
              <Icon size={17} />
              <span>{label}</span>
            </button>
          ))}
        </nav>

        {/* Bottom: Theme Toggle */}
        <div className="px-3 pb-5">
          <div
            className="h-px mb-4"
            style={{ background: 'var(--border)' }}
          />
          <button
            onClick={toggleTheme}
            className="nav-item w-full text-left"
          >
            {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
            <span>{theme === 'dark' ? 'Light Mode' : 'Dark Mode'}</span>
          </button>
        </div>
      </aside>
    </>
  );
}
