import React, { useState } from 'react';
import { NavLink, Outlet, useNavigate, Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import LoadingSpinner from '../../components/LoadingSpinner';

const navItems = [
  { label: 'Dashboard', to: '/admin', icon: '📊', end: true },
  { label: 'Circulars', to: '/admin/circulars', icon: '📄' },
  { label: 'Stores Instructions', to: '/admin/stores-instructions', icon: '📋' },
  { label: 'RB Instructions', to: '/admin/rb-instructions', icon: '🏛️' },
  { label: 'JPOs', to: '/admin/jpos', icon: '🤝' },
  { label: 'Achievements', to: '/admin/achievements', icon: '🏆' },
  { label: 'Transfer Orders', to: '/admin/transfer-orders', icon: '🔄' },
  { label: 'Work Distribution', to: '/admin/work-distribution', icon: '📌' },
  { label: 'Meeting Minutes', to: '/admin/meeting-minutes', icon: '📝' },
  { label: 'Inspections', to: '/admin/inspections', icon: '🔍' },
  { label: 'Officers', to: '/admin/officers', icon: '👤' },
  { label: 'Org Details', to: '/admin/org', icon: '🏢' },
];

export default function AdminLayout() {
  const { admin, loading, logout } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  if (loading) return <LoadingSpinner message="Authenticating..." />;
  if (!admin) return <Navigate to="/admin/login" replace />;

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="p-4 border-b border-blue-800">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-railway-blue font-bold text-xs">
            CR
          </div>
          <div className="text-white">
            <div className="text-xs font-bold leading-tight">CR Stores</div>
            <div className="text-xs text-blue-300 leading-tight">Admin Panel</div>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto p-3 space-y-0.5" aria-label="Admin navigation">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            onClick={() => setSidebarOpen(false)}
            className={({ isActive }) =>
              `flex items-center gap-2.5 px-3 py-2 rounded-md text-sm transition-colors ${
                isActive
                  ? 'bg-white/20 text-white font-semibold'
                  : 'text-blue-200 hover:bg-white/10 hover:text-white'
              }`
            }
          >
            <span aria-hidden="true">{item.icon}</span>
            {item.label}
          </NavLink>
        ))}
      </nav>

      {/* Footer */}
      <div className="p-3 border-t border-blue-800">
        <div className="text-xs text-blue-300 mb-2 px-3">Logged in as: {admin.username}</div>
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-2 px-3 py-2 rounded-md text-sm text-blue-200 hover:bg-white/10 hover:text-white transition-colors"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
          </svg>
          Logout
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen bg-gray-100 overflow-hidden">
      {/* Desktop sidebar */}
      <aside className="hidden md:flex md:w-56 bg-railway-blue flex-col shrink-0">
        <SidebarContent />
      </aside>

      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div className="md:hidden fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-black/50"
            onClick={() => setSidebarOpen(false)}
          />
          <aside className="relative w-56 bg-railway-blue flex flex-col z-10">
            <SidebarContent />
          </aside>
        </div>
      )}

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top bar */}
        <header className="bg-white border-b border-gray-200 px-4 py-3 flex items-center gap-3">
          <button
            className="md:hidden p-1.5 rounded-md hover:bg-gray-100"
            onClick={() => setSidebarOpen(true)}
            aria-label="Open menu"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
          <h1 className="font-semibold text-gray-800">CMS Dashboard — Central Railway Stores</h1>
          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="ml-auto text-sm text-railway-blue hover:underline"
          >
            View Site →
          </a>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
