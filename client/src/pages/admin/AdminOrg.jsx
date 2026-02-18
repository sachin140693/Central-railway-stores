import React, { useEffect, useState } from 'react';
import { adminOrgApi } from '../../api';
import LoadingSpinner from '../../components/LoadingSpinner';

const ORG_KEYS = [
  { key: 'about', label: 'About the Department', placeholder: 'Department history and overview...' },
  { key: 'jurisdiction', label: 'Jurisdiction', placeholder: 'Geographic and functional jurisdiction...' },
  { key: 'mandate', label: 'Mandate', placeholder: 'Department mandate and objectives...' },
  { key: 'org_chart_note', label: 'Organisation Chart Note', placeholder: 'Note about the org hierarchy...' },
];

function OrgField({ keyDef, value, onSave }) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(value);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    try {
      await onSave(keyDef.key, draft);
      setSuccess(true);
      setEditing(false);
      setTimeout(() => setSuccess(false), 3000);
    } catch {
      // ignore
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-semibold text-gray-800">{keyDef.label}</h3>
        {!editing ? (
          <button
            onClick={() => { setDraft(value); setEditing(true); }}
            className="text-sm text-railway-blue hover:underline font-medium"
          >
            Edit
          </button>
        ) : (
          <div className="flex gap-2">
            <button
              onClick={handleSave}
              disabled={saving}
              className="btn-primary btn-sm"
            >
              {saving ? 'Saving...' : 'Save'}
            </button>
            <button onClick={() => setEditing(false)} className="btn-secondary btn-sm">
              Cancel
            </button>
          </div>
        )}
      </div>

      {editing ? (
        <textarea
          rows={6}
          className="form-input resize-y"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder={keyDef.placeholder}
          aria-label={keyDef.label}
        />
      ) : (
        <p className="text-gray-600 text-sm leading-relaxed whitespace-pre-wrap">
          {value || <span className="text-gray-400 italic">No content yet. Click Edit to add.</span>}
        </p>
      )}

      {success && (
        <p className="text-green-600 text-xs mt-2" role="status">
          ✓ Saved successfully
        </p>
      )}
    </div>
  );
}

export default function AdminOrg() {
  const [org, setOrg] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    document.title = 'Organisation Details — Admin';
    adminOrgApi
      .getDetails()
      .then((res) => setOrg(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const handleSave = async (key, value) => {
    await adminOrgApi.update(key, value);
    setOrg((prev) => ({ ...prev, [key]: value }));
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-xl font-bold text-gray-900">Organisation Details</h2>
        <p className="text-sm text-gray-500 mt-0.5">
          Edit the text shown on the public About page.
        </p>
      </div>

      <div className="space-y-4">
        {ORG_KEYS.map((keyDef) => (
          <OrgField
            key={keyDef.key}
            keyDef={keyDef}
            value={org[keyDef.key] || ''}
            onSave={handleSave}
          />
        ))}
      </div>
    </div>
  );
}
