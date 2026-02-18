import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { adminDocumentsApi, adminOfficersApi } from '../../api';

const modules = [
  { label: 'Circulars', to: '/admin/circulars', icon: '📄', type: 'circular' },
  { label: 'Stores Instructions', to: '/admin/stores-instructions', icon: '📋', type: 'stores_instruction' },
  { label: 'RB Instructions', to: '/admin/rb-instructions', icon: '🏛️', type: 'rb_instruction' },
  { label: 'JPOs', to: '/admin/jpos', icon: '🤝', type: 'jpo' },
  { label: 'Achievements', to: '/admin/achievements', icon: '🏆', type: 'achievement' },
  { label: 'Transfer Orders', to: '/admin/transfer-orders', icon: '🔄', type: 'transfer_order' },
  { label: 'Work Distribution', to: '/admin/work-distribution', icon: '📌', type: 'work_distribution' },
  { label: 'Meeting Minutes', to: '/admin/meeting-minutes', icon: '📝', type: 'meeting_minutes' },
  { label: 'Inspections', to: '/admin/inspections', icon: '🔍', type: 'inspection' },
];

export default function AdminDashboard() {
  const { admin } = useAuth();
  const [counts, setCounts] = useState({});

  useEffect(() => {
    document.title = 'Admin Dashboard — CR Stores';
    // Fetch counts for each document type
    modules.forEach(({ type }) => {
      adminDocumentsApi
        .getAll(type, { page: 1 })
        .then((res) => {
          setCounts((prev) => ({ ...prev, [type]: res.data.pagination.total }));
        })
        .catch(() => {});
    });
  }, []);

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Welcome, {admin?.username}!</h2>
        <p className="text-gray-500 text-sm mt-1">
          Manage all content for the Central Railway Stores Department portal.
        </p>
      </div>

      {/* Quick stats */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 mb-8">
        {modules.map(({ label, to, icon, type }) => (
          <Link
            key={type}
            to={to}
            className="card hover:shadow-md transition-shadow text-center group"
          >
            <div className="text-3xl mb-2" aria-hidden="true">{icon}</div>
            <div className="text-2xl font-bold text-railway-blue">
              {counts[type] !== undefined ? counts[type] : '—'}
            </div>
            <div className="text-xs text-gray-500 group-hover:text-railway-blue transition-colors mt-0.5">
              {label}
            </div>
          </Link>
        ))}
        <Link
          to="/admin/officers"
          className="card hover:shadow-md transition-shadow text-center group"
        >
          <div className="text-3xl mb-2" aria-hidden="true">👤</div>
          <div className="text-xs text-gray-500 group-hover:text-railway-blue transition-colors mt-0.5 pt-6">
            Officers
          </div>
        </Link>
      </div>

      {/* Quick actions */}
      <div className="card">
        <h3 className="font-semibold text-gray-800 mb-4">Quick Upload</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {modules.slice(0, 8).map(({ label, to }) => (
            <Link
              key={to}
              to={`${to}?action=upload`}
              className="flex items-center gap-2 px-3 py-2 border border-dashed border-gray-300 rounded-md text-sm text-gray-600 hover:border-railway-blue hover:text-railway-blue transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              {label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
