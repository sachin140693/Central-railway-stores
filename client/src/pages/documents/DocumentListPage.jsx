import React, { useEffect, useState, useCallback } from 'react';
import PageHeader from '../../components/PageHeader';
import DocumentTable from '../../components/DocumentTable';
import DocumentFilters from '../../components/DocumentFilters';
import Pagination from '../../components/Pagination';
import LoadingSpinner from '../../components/LoadingSpinner';
import ErrorMessage from '../../components/ErrorMessage';

/**
 * Reusable document listing page.
 * Props:
 *   - title: string
 *   - subtitle: string
 *   - breadcrumbs: array
 *   - columns: array of { key, label }
 *   - fetchFn: function(params) => Promise<axios response>
 *   - pageTitle: string (document.title)
 */
export default function DocumentListPage({ title, subtitle, breadcrumbs, columns, fetchFn, pageTitle }) {
  const [data, setData] = useState({ data: [], pagination: null });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({});
  const [page, setPage] = useState(1);

  useEffect(() => {
    if (pageTitle) document.title = `${pageTitle} — CR Stores`;
  }, [pageTitle]);

  const load = useCallback(() => {
    setLoading(true);
    setError(null);
    const cleanFilters = Object.fromEntries(
      Object.entries({ ...filters, page }).filter(([, v]) => v !== '' && v != null)
    );
    fetchFn(cleanFilters)
      .then((res) => setData(res.data))
      .catch(() => setError(`Failed to load ${title.toLowerCase()}.`))
      .finally(() => setLoading(false));
  }, [filters, page, fetchFn, title]);

  useEffect(() => {
    load();
  }, [load]);

  const handleReset = () => {
    setFilters({});
    setPage(1);
  };

  return (
    <>
      <PageHeader title={title} subtitle={subtitle} breadcrumbs={breadcrumbs} />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <DocumentFilters
          filters={filters}
          onChange={(f) => { setFilters(f); setPage(1); }}
          onReset={handleReset}
        />

        {loading && <LoadingSpinner />}
        {error && <ErrorMessage message={error} onRetry={load} />}

        {!loading && !error && (
          <>
            <div className="card p-0 overflow-hidden">
              <DocumentTable documents={data.data} columns={columns} />
            </div>
            <Pagination
              pagination={data.pagination}
              onPageChange={(p) => { setPage(p); window.scrollTo(0, 0); }}
            />
          </>
        )}
      </main>
    </>
  );
}
