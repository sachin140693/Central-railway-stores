import React, { useEffect, useState } from 'react';
import PageHeader from '../../components/PageHeader';
import Pagination from '../../components/Pagination';
import DocumentFilters from '../../components/DocumentFilters';
import LoadingSpinner from '../../components/LoadingSpinner';
import ErrorMessage from '../../components/ErrorMessage';
import { documentsApi } from '../../api';
import { formatDate, ViewPdfButton } from '../../components/DocumentTable';

export default function Achievements() {
  const [data, setData] = useState({ data: [], pagination: null });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({});
  const [page, setPage] = useState(1);

  useEffect(() => {
    document.title = 'Achievements — CR Stores';
  }, []);

  useEffect(() => {
    setLoading(true);
    setError(null);
    documentsApi
      .getAchievements({ ...filters, page })
      .then((res) => setData(res.data))
      .catch(() => setError('Failed to load achievements.'))
      .finally(() => setLoading(false));
  }, [filters, page]);

  const handleReset = () => {
    setFilters({});
    setPage(1);
  };

  return (
    <>
      <PageHeader
        title="Achievements & Good Work Done"
        subtitle="Recognitions and notable accomplishments of the Stores Department"
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'About' }, { label: 'Achievements' }]}
      />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <DocumentFilters filters={filters} onChange={(f) => { setFilters(f); setPage(1); }} onReset={handleReset} />

        {loading && <LoadingSpinner />}
        {error && <ErrorMessage message={error} onRetry={() => setPage(1)} />}

        {!loading && !error && data.data.length === 0 && (
          <div className="card text-center text-gray-500 py-12">
            <p className="font-medium">No achievements found</p>
            <p className="text-sm mt-1">Try adjusting your filters or check back later.</p>
          </div>
        )}

        {!loading && !error && data.data.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {data.data.map((doc) => (
              <div key={doc.id} className="card hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-railway-blue">{doc.title}</h3>
                    {doc.description && (
                      <p className="text-sm text-gray-600 mt-1 line-clamp-3">{doc.description}</p>
                    )}
                    <div className="flex items-center gap-3 mt-2 text-xs text-gray-400 flex-wrap">
                      {doc.dateIssued && <span>{formatDate(doc.dateIssued)}</span>}
                      {doc.issuingAuthority && <span>{doc.issuingAuthority}</span>}
                    </div>
                  </div>
                  <div className="shrink-0">
                    <ViewPdfButton filePath={doc.filePath} originalName={doc.originalName} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {!loading && (
          <Pagination
            pagination={data.pagination}
            onPageChange={(p) => { setPage(p); window.scrollTo(0, 0); }}
          />
        )}
      </main>
    </>
  );
}
