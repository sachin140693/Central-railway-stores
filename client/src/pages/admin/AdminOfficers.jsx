import React, { useEffect, useState, useCallback } from 'react';
import { adminOfficersApi } from '../../api';
import LoadingSpinner from '../../components/LoadingSpinner';

const EMPTY_FORM = {
  name: '',
  designation: '',
  department: '',
  phone: '',
  email: '',
  officeLocation: '',
  displayOrder: '',
};

function OfficerForm({ initial, onSave, onCancel }) {
  const [form, setForm] = useState({ ...EMPTY_FORM, ...initial });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.designation.trim()) {
      setError('Name and designation are required.');
      return;
    }
    setSaving(true);
    setError('');
    try {
      if (initial?.id) {
        await adminOfficersApi.update(initial.id, form);
      } else {
        await adminOfficersApi.create(form);
      }
      onSave();
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to save officer.');
    } finally {
      setSaving(false);
    }
  };

  const field = (id, label, type = 'text', required = false) => (
    <div>
      <label className="form-label" htmlFor={id}>
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <input
        id={id}
        type={type}
        className="form-input"
        value={form[id] || ''}
        onChange={(e) => setForm({ ...form, [id]: e.target.value })}
        required={required}
      />
    </div>
  );

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {field('name', 'Full Name', 'text', true)}
        {field('designation', 'Designation', 'text', true)}
        {field('department', 'Department')}
        {field('phone', 'Phone', 'tel')}
        {field('email', 'Email', 'email')}
        {field('officeLocation', 'Office Location')}
        {field('displayOrder', 'Display Order (for sorting)', 'number')}
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 text-sm px-3 py-2 rounded-md" role="alert">
          {error}
        </div>
      )}

      <div className="flex items-center gap-3">
        <button type="submit" disabled={saving} className="btn-primary flex items-center gap-2">
          {saving && <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />}
          {saving ? 'Saving...' : initial?.id ? 'Update Officer' : 'Add Officer'}
        </button>
        <button type="button" onClick={onCancel} className="btn-secondary">
          Cancel
        </button>
      </div>
    </form>
  );
}

export default function AdminOfficers() {
  const [officers, setOfficers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editOfficer, setEditOfficer] = useState(null);
  const [deleteId, setDeleteId] = useState(null);

  useEffect(() => {
    document.title = 'Officers — Admin';
  }, []);

  const load = useCallback(() => {
    setLoading(true);
    adminOfficersApi
      .getAll()
      .then((res) => setOfficers(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => { load(); }, [load]);

  const handleSave = () => {
    setShowForm(false);
    setEditOfficer(null);
    load();
  };

  const handleDelete = async (id) => {
    await adminOfficersApi.delete(id);
    setDeleteId(null);
    load();
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-bold text-gray-900">Officers</h2>
          <p className="text-sm text-gray-500 mt-0.5">{officers.length} officer{officers.length !== 1 ? 's' : ''}</p>
        </div>
        <button
          onClick={() => { setShowForm(true); setEditOfficer(null); }}
          className="btn-primary btn-sm flex items-center gap-1"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Add Officer
        </button>
      </div>

      {(showForm || editOfficer) && (
        <div className="card mb-6">
          <h3 className="font-semibold text-gray-800 mb-4">
            {editOfficer ? 'Edit Officer' : 'Add New Officer'}
          </h3>
          <OfficerForm
            initial={editOfficer}
            onSave={handleSave}
            onCancel={() => { setShowForm(false); setEditOfficer(null); }}
          />
        </div>
      )}

      {deleteId && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6" role="dialog">
          <p className="text-red-700 font-medium">Delete this officer?</p>
          <p className="text-xs text-red-500 mt-1">This action cannot be undone.</p>
          <div className="flex gap-2 mt-3">
            <button onClick={() => handleDelete(deleteId)} className="btn-danger btn-sm">
              Yes, Delete
            </button>
            <button onClick={() => setDeleteId(null)} className="btn-secondary btn-sm">
              Cancel
            </button>
          </div>
        </div>
      )}

      {loading ? (
        <LoadingSpinner />
      ) : officers.length === 0 ? (
        <div className="card text-center text-gray-500 py-12">
          <p className="font-medium">No officers added yet.</p>
          <button onClick={() => setShowForm(true)} className="mt-3 text-sm text-railway-blue hover:underline">
            Add your first officer
          </button>
        </div>
      ) : (
        <div className="card p-0 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  {['Name', 'Designation', 'Department', 'Phone', 'Email', 'Location', 'Order', 'Actions'].map((h) => (
                    <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {officers.map((o) => (
                  <tr key={o.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-3 font-medium text-gray-800 whitespace-nowrap">{o.name}</td>
                    <td className="px-4 py-3 text-gray-600 max-w-[200px]">
                      <div className="truncate">{o.designation}</div>
                    </td>
                    <td className="px-4 py-3 text-gray-500">{o.department || '—'}</td>
                    <td className="px-4 py-3 text-gray-500 whitespace-nowrap">{o.phone || '—'}</td>
                    <td className="px-4 py-3 text-gray-500 max-w-[180px]">
                      <div className="truncate">{o.email || '—'}</div>
                    </td>
                    <td className="px-4 py-3 text-gray-500 whitespace-nowrap">{o.officeLocation || '—'}</td>
                    <td className="px-4 py-3 text-gray-400 text-center">{o.displayOrder}</td>
                    <td className="px-4 py-3">
                      <div className="flex gap-2">
                        <button
                          onClick={() => { setEditOfficer(o); setShowForm(false); window.scrollTo(0, 0); }}
                          className="text-xs text-blue-600 hover:text-blue-800 font-medium"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => setDeleteId(o.id)}
                          className="text-xs text-red-600 hover:text-red-800 font-medium"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
