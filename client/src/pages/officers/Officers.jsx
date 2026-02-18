import React, { useEffect, useState } from 'react';
import PageHeader from '../../components/PageHeader';
import LoadingSpinner from '../../components/LoadingSpinner';
import ErrorMessage from '../../components/ErrorMessage';
import { officersApi } from '../../api';

function OfficerCard({ officer }) {
  return (
    <div className="card hover:shadow-md transition-shadow">
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 rounded-full bg-railway-blue text-white flex items-center justify-center font-bold text-lg shrink-0">
          {officer.name.charAt(0)}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-railway-blue">{officer.name}</h3>
          <p className="text-sm font-medium text-gray-700">{officer.designation}</p>
          {officer.department && (
            <p className="text-sm text-gray-500">{officer.department}</p>
          )}
          <div className="mt-2 space-y-1">
            {officer.phone && (
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <svg className="w-3.5 h-3.5 text-gray-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <a href={`tel:${officer.phone}`} className="hover:text-railway-blue transition-colors">
                  {officer.phone}
                </a>
              </div>
            )}
            {officer.email && (
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <svg className="w-3.5 h-3.5 text-gray-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <a href={`mailto:${officer.email}`} className="hover:text-railway-blue transition-colors break-all">
                  {officer.email}
                </a>
              </div>
            )}
            {officer.officeLocation && (
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <svg className="w-3.5 h-3.5 text-gray-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                {officer.officeLocation}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Officers() {
  const [officers, setOfficers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState('');
  const [searchInput, setSearchInput] = useState('');

  useEffect(() => {
    document.title = 'Officers & Contacts — CR Stores';
  }, []);

  useEffect(() => {
    setLoading(true);
    setError(null);
    officersApi
      .getAll(search ? { search } : {})
      .then((res) => setOfficers(res.data))
      .catch(() => setError('Failed to load officers.'))
      .finally(() => setLoading(false));
  }, [search]);

  const handleSearch = (e) => {
    e.preventDefault();
    setSearch(searchInput.trim());
  };

  return (
    <>
      <PageHeader
        title="Officers & Contacts"
        subtitle="Contact directory for Stores Department officers"
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Officers' }, { label: 'Officers & Contacts' }]}
      />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Search */}
        <form onSubmit={handleSearch} className="mb-8 flex gap-2 max-w-md">
          <input
            type="text"
            placeholder="Search by name or designation..."
            className="form-input flex-1"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            aria-label="Search officers"
          />
          <button type="submit" className="btn-primary shrink-0">
            Search
          </button>
          {search && (
            <button
              type="button"
              onClick={() => { setSearch(''); setSearchInput(''); }}
              className="btn-secondary shrink-0"
            >
              Clear
            </button>
          )}
        </form>

        {loading && <LoadingSpinner />}
        {error && <ErrorMessage message={error} />}

        {!loading && !error && (
          <>
            {officers.length === 0 ? (
              <div className="card text-center text-gray-500 py-12">
                <p className="font-medium">No officers found</p>
                {search && <p className="text-sm mt-1">Try a different search term.</p>}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                {officers.map((officer) => (
                  <OfficerCard key={officer.id} officer={officer} />
                ))}
              </div>
            )}
            <p className="text-sm text-gray-400 mt-4 text-right">
              {officers.length} officer{officers.length !== 1 ? 's' : ''} listed
            </p>
          </>
        )}
      </main>
    </>
  );
}
