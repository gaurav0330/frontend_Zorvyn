import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Menu, Search, Shield, Eye, ChevronDown } from 'lucide-react';

export default function Topbar() {
  const { state, dispatch } = useApp();
  const { role, activePage } = state;
  const [roleOpen, setRoleOpen] = useState(false);

  const pageTitles = {
    dashboard: 'Dashboard',
    transactions: 'Transactions',
    insights: 'Insights',
  };

  const roles = [
    { id: 'admin', label: 'Admin', icon: Shield, desc: 'Full access' },
    { id: 'viewer', label: 'Viewer', icon: Eye, desc: 'Read only' },
  ];

  const currentRole = roles.find(r => r.id === role);

  return (
    <header
      className="flex items-center gap-3 px-4 sm:px-6 py-4 border-b sticky top-0 z-20"
      style={{ background: 'var(--card)', borderColor: 'var(--border)' }}
    >
      {/* Mobile Menu Button */}
      <button
        className="lg:hidden p-2 rounded-lg transition-colors"
        style={{ color: 'var(--text-secondary)' }}
        onClick={() => dispatch({ type: 'TOGGLE_SIDEBAR' })}
      >
        <Menu size={20} />
      </button>

      {/* Page Title */}
      <div className="flex-1">
        <h1
          className="text-lg font-bold tracking-tight"
          style={{ fontFamily: 'Syne', color: 'var(--text-primary)' }}
        >
          {pageTitles[activePage]}
        </h1>
      </div>

      {/* Search Bar - hidden on small mobile */}
      <div className="relative hidden sm:flex items-center">
        <Search
          size={15}
          className="absolute left-3"
          style={{ color: 'var(--text-secondary)' }}
        />
        <input
          type="text"
          placeholder="Search..."
          className="input-base pl-9 w-48"
          value={state.filters.search}
          onChange={(e) => {
            if (activePage === 'transactions') {
              dispatch({ type: 'SET_FILTER', payload: { search: e.target.value } });
            }
          }}
          onFocus={() => {
            if (activePage !== 'transactions') {
              dispatch({ type: 'SET_PAGE', payload: 'transactions' });
            }
          }}
        />
      </div>

      {/* Role Switcher */}
      <div className="relative">
        <button
          className="flex items-center gap-2 px-3 py-2 rounded-10 border text-sm font-medium transition-all"
          style={{
            background: 'var(--bg)',
            borderColor: 'var(--border)',
            color: 'var(--text-primary)',
            borderRadius: 10,
          }}
          onClick={() => setRoleOpen(!roleOpen)}
        >
          {role === 'admin' ? (
            <Shield size={14} style={{ color: 'var(--accent)' }} />
          ) : (
            <Eye size={14} style={{ color: 'var(--text-secondary)' }} />
          )}
          <span className="hidden sm:inline">{currentRole?.label}</span>
          <ChevronDown size={13} style={{ color: 'var(--text-secondary)' }} />
        </button>

        {roleOpen && (
          <div
            className="absolute right-0 top-full mt-2 w-44 rounded-xl border overflow-hidden shadow-lg z-50"
            style={{ background: 'var(--card)', borderColor: 'var(--border)' }}
          >
            {roles.map(({ id, label, icon: Icon, desc }) => (
              <button
                key={id}
                className="w-full flex items-center gap-3 px-4 py-3 text-sm transition-colors hover:opacity-80 text-left"
                style={{
                  background: role === id ? 'rgba(99,102,241,0.1)' : 'transparent',
                  color: role === id ? 'var(--accent)' : 'var(--text-primary)',
                }}
                onClick={() => {
                  dispatch({ type: 'SET_ROLE', payload: id });
                  setRoleOpen(false);
                }}
              >
                <Icon size={15} />
                <div>
                  <div className="font-medium">{label}</div>
                  <div className="text-xs" style={{ color: 'var(--text-secondary)' }}>{desc}</div>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Avatar */}
      <div
        className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold text-white flex-shrink-0"
        style={{ background: 'var(--accent)' }}
      >
        {role === 'admin' ? 'A' : 'V'}
      </div>
    </header>
  );
}
