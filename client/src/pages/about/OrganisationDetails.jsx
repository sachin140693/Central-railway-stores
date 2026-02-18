import React, { useEffect, useState } from 'react';
import PageHeader from '../../components/PageHeader';
import LoadingSpinner from '../../components/LoadingSpinner';
import ErrorMessage from '../../components/ErrorMessage';
import { orgApi } from '../../api';

export default function OrganisationDetails() {
  const [org, setOrg] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    document.title = 'Organisation Details — CR Stores';
    orgApi
      .getDetails()
      .then((res) => setOrg(res.data))
      .catch(() => setError('Failed to load organisation details.'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      <PageHeader
        title="Organisation Details"
        subtitle="About the Stores Department of Central Railway"
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'About' }, { label: 'Organisation Details' }]}
      />
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {loading && <LoadingSpinner />}
        {error && <ErrorMessage message={error} />}
        {org && (
          <div className="space-y-8">
            <section className="card">
              <h2 className="text-xl font-semibold text-railway-blue mb-3 flex items-center gap-2">
                <span className="w-1 h-6 bg-railway-orange rounded-full inline-block" />
                About the Department
              </h2>
              <p className="text-gray-700 leading-relaxed">{org.about}</p>
            </section>

            {org.jurisdiction && (
              <section className="card">
                <h2 className="text-xl font-semibold text-railway-blue mb-3 flex items-center gap-2">
                  <span className="w-1 h-6 bg-railway-orange rounded-full inline-block" />
                  Jurisdiction
                </h2>
                <p className="text-gray-700 leading-relaxed">{org.jurisdiction}</p>
              </section>
            )}

            {org.mandate && (
              <section className="card">
                <h2 className="text-xl font-semibold text-railway-blue mb-3 flex items-center gap-2">
                  <span className="w-1 h-6 bg-railway-orange rounded-full inline-block" />
                  Mandate
                </h2>
                <p className="text-gray-700 leading-relaxed">{org.mandate}</p>
              </section>
            )}

            {/* Additional keys */}
            {Object.entries(org)
              .filter(([ k]) => !['about', 'jurisdiction', 'mandate', 'org_chart_note'].includes(k))
              .map(([key, value]) => (
                <section key={key} className="card">
                  <h2 className="text-xl font-semibold text-railway-blue mb-3 capitalize">
                    {key.replace(/_/g, ' ')}
                  </h2>
                  <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">{value}</p>
                </section>
              ))}
          </div>
        )}
      </main>
    </>
  );
}
