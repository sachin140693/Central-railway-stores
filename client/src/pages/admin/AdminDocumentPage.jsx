import React, { useEffect, useState, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { adminDocumentsApi } from '../../api';
import LoadingSpinner from '../../components/LoadingSpinner';
import { SUBJECT_CATEGORIES } from '../../components/DocumentFilters';
import { formatDate } from '../../components/DocumentTable';

function DocumentForm({ docType, initial, onSave, onCancel }) {
  const [form, setForm] = useState({
    title: '',
    referenceNumber: '',
    subjectCategory: '',
    dateIssued: '',
    issuingAuthority: '',
    description: '',
    ...initial,
  });
  const [file, setFile] = useState(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim()) {
      setError('Title is required.');
      return;
    }
    setSaving(true);
    setError('');

    const formData = new FormData();
    Object.entries(form).forEach(([k, v]) => {
      if (v !== '' && v != null) formData.append(k, v);
    });
    if (file) formData.append('file', file);

    try {
      if (initial?.id) {
        await adminDocumentsApi.update(docType, initial.id, formData);
      } else {
        await adminDocumentsApi.create(docType, formData);
      }
      onSave();
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to save document.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="sm:col-span-2">
          <label className="form-label" htmlFor="doc-title">
            Title <span className="text-red-500">*</span>
          </label>
          <input
            id="doc-title"
            type="text"
            className="form-input"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            required
          />
        </div>

        <div>
          <label className="form-label" htmlFor="doc-ref">
            Reference Number
          </label>
          <input
            id="doc-ref"
            type="text"
            className="form-input"
            value={form.referenceNumber}
            onChange={(e) => setForm({ ...form, referenceNumber: e.target.value })}
          />
        </div>

        <div>
          <label className="form-label" htmlFor="doc-subject">
            Subject / Category
          </label>
          <select
            id="doc-subject"
            className="form-select"
            value={form.subjectCategory}
            onChange={(e) => setForm({ ...form, subjectCategory: e.target.value })}
          >
            <option value="">— Select —</option>
            {SUBJECT_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="form-label" htmlFor="doc-date">
            Date Issued
          </label>
          <input
            id="doc-date"
            type="date"
            className="form-input"
            value={form.dateIssued ? form.dateIssued.split('T')[0] : ''}
            onChange={(e) => setForm({ ...form, dateIssued: e.target.value })}
          />
        </div>

        <div>
          <label className="form-label" htmlFor="doc-authority">
            Issuing Authority
          </label>
          <input
            id="doc-authority"
            type="text"
            className="form-input"
            value={form.issuingAuthority}
            onChange={(e) => setForm({ ...form, issuingAuthority: e.target.value })}
          />
        </div>

        <div className="sm:col-span-2">
          <label className="form-label" htmlFor="doc-desc">
            Description (optional)
          </label>
          <textarea
            id="doc-desc"
            rows={3}
            className="form-input resize-none"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
        </div>

        <div className="sm:col-span-2">
          <label className="form-label" htmlFor="doc-file">
            PDF File {initial?.filePath ? '(leave blank to keep existing)' : ''}
          </label>
          <input
            id="doc-file"
            type="file"
            accept="application/pdf"
            className="form-input cursor-pointer file:mr-3 file:border-0 file:bg-railway-blue file:text-white file:px-3 file:py-1 file:rounded file:text-sm file:cursor-pointer"
            onChange={(e) => setFile(e.target.files[0] || null)}
          />
          {initial?.originalName && (
            <p className="text-xs text-gray-400 mt-1">
              Current file: {initial.originalName}
            </p>
          )}
          <p className="text-xs text-gray-400 mt-1">Maximum file size: 20 MB. PDF only.</p>
        </div>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 text-sm px-3 py-2 rounded-md" role="alert">
          {error}
        </div>
      )}

      <div className="flex items-center gap-3 pt-2">
        <button type="submit" disabled={saving} className="btn-primary flex items-center gap-2">
          {saving && (
            <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
          )}
          {saving ? 'Saving...' : initial?.id ? 'Update Document' : 'Upload Document'}
        </button>
        <button type="button" onClick={onCancel} className="btn-secondary">
          Cancel
        </button>
      </div>
    </form>
  );
}

function DeleteConfirm({ doc, onConfirm, onCancel }) {
  const [deleting, setDeleting] = useState(false);

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await onConfirm();
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="bg-red-50 border border-red-200 rounded-lg p-4" role="dialog" aria-modal="true">
      <p className="text-red-700 font-medium">Are you sure you want to delete this document?</p>
      <p className="text-sm text-red-600 mt-1 truncate">"{doc.title}"</p>
      <p className="text-xs text-red-500 mt-1">This action cannot be undone. The PDF file will also be deleted.</p>
      <div className="flex gap-2 mt-3">
        <button onClick={handleDelete} disabled={deleting} className="btn-danger btn-sm">
          {deleting ? 'Deleting...' : 'Yes, Delete'}
        </button>
        <button onClick={onCancel} className="btn-secondary btn-sm">
          Cancel
        </button>
      </div>
    </div>
  );
}

/**
 * Reusable admin document management page.
 * Props: docType (string), title (string), pageTitle (string)
 */
export default function AdminDocumentPage({ docType, title, pageTitle }) {
  const [searchParams] = useSearchParams();
  const [docs, setDocs] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [showForm, setShowForm] = useState(searchParams.get('action') === 'upload');
  const [editDoc, setEditDoc] = useState(null);
  const [deleteDoc, setDeleteDoc] = useState(null);

  useEffect(() => {
    document.title = `${pageTitle || title} — Admin`;
  }, [title, pageTitle]);

  const load = useCallback(() => {
    setLoading(true);
    adminDocumentsApi
      .getAll(docType, { page })
      .then((res) => {
        setDocs(res.data.data);
        setPagination(res.data.pagination);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [docType, page]);

  useEffect(() => {
    load();
  }, [load]);

  const handleSave = () => {
    setShowForm(false);
    setEditDoc(null);
    load();
  };

  const handleDelete = async (doc) => {
    await adminDocumentsApi.delete(docType, doc.id);
    setDeleteDoc(null);
    load();
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-bold text-gray-900">{title}</h2>
          {pagination && (
            <p className="text-sm text-gray-500 mt-0.5">{pagination.total} document{pagination.total !== 1 ? 's' : ''}</p>
          )}
        </div>
        <button
          onClick={() => { setShowForm(true); setEditDoc(null); }}
          className="btn-primary btn-sm flex items-center gap-1"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Upload New
        </button>
      </div>

      {/* Upload / Edit form */}
      {(showForm || editDoc) && (
        <div className="card mb-6">
          <h3 className="font-semibold text-gray-800 mb-4">
            {editDoc ? 'Edit Document' : 'Upload New Document'}
          </h3>
          <DocumentForm
            docType={docType}
            initial={editDoc}
            onSave={handleSave}
            onCancel={() => { setShowForm(false); setEditDoc(null); }}
          />
        </div>
      )}

      {/* Delete confirm */}
      {deleteDoc && (
        <div className="mb-6">
          <DeleteConfirm
            doc={deleteDoc}
            onConfirm={() => handleDelete(deleteDoc)}
            onCancel={() => setDeleteDoc(null)}
          />
        </div>
      )}

      {/* Document table */}
      {loading ? (
        <LoadingSpinner />
      ) : docs.length === 0 ? (
        <div className="card text-center text-gray-500 py-12">
          <p className="font-medium">No documents uploaded yet.</p>
          <button
            onClick={() => setShowForm(true)}
            className="mt-3 text-sm text-railway-blue hover:underline"
          >
            Upload your first document
          </button>
        </div>
      ) : (
        <div className="card p-0 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Title</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Ref No.</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Subject</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Date</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">File</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {docs.map((doc) => (
                  <tr key={doc.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-3 text-gray-800 max-w-xs">
                      <div className="truncate font-medium">{doc.title}</div>
                      {doc.issuingAuthority && (
                        <div className="text-xs text-gray-400 truncate">{doc.issuingAuthority}</div>
                      )}
                    </td>
                    <td className="px-4 py-3 text-gray-600 whitespace-nowrap">{doc.referenceNumber || '—'}</td>
                    <td className="px-4 py-3">
                      {doc.subjectCategory ? (
                        <span className="badge bg-blue-100 text-blue-700">{doc.subjectCategory}</span>
                      ) : (
                        <span className="text-gray-400">—</span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-gray-600 whitespace-nowrap">{formatDate(doc.dateIssued)}</td>
                    <td className="px-4 py-3">
                      {doc.filePath ? (
                        <a
                          href={`/uploads/${doc.filePath}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-railway-blue hover:underline text-xs"
                          title={doc.originalName}
                        >
                          View PDF
                        </a>
                      ) : (
                        <span className="text-gray-400 text-xs">No file</span>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => { setEditDoc(doc); setShowForm(false); window.scrollTo(0, 0); }}
                          className="text-xs text-blue-600 hover:text-blue-800 font-medium"
                          aria-label={`Edit ${doc.title}`}
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => setDeleteDoc(doc)}
                          className="text-xs text-red-600 hover:text-red-800 font-medium"
                          aria-label={`Delete ${doc.title}`}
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

          {/* Pagination */}
          {pagination && pagination.totalPages > 1 && (
            <div className="px-4 py-3 border-t border-gray-100 flex items-center justify-between text-sm text-gray-500">
              <span>
                Page {pagination.page} of {pagination.totalPages}
              </span>
              <div className="flex gap-2">
                <button
                  disabled={pagination.page === 1}
                  onClick={() => setPage(page - 1)}
                  className="px-3 py-1 border border-gray-300 rounded disabled:opacity-40 hover:bg-gray-50"
                >
                  Prev
                </button>
                <button
                  disabled={pagination.page === pagination.totalPages}
                  onClick={() => setPage(page + 1)}
                  className="px-3 py-1 border border-gray-300 rounded disabled:opacity-40 hover:bg-gray-50"
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
