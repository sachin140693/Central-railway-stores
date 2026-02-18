import React, { useEffect, useState } from 'react';
import PageHeader from '../../components/PageHeader';
import LoadingSpinner from '../../components/LoadingSpinner';
import { orgApi } from '../../api';

const chartData = [
  {
    level: 0,
    title: 'Principal Chief Materials Manager (PCMM)',
    rank: 'SAG / HAG Grade',
  },
  {
    level: 1,
    title: 'Chief Materials Manager (General)',
    rank: 'SAG Grade',
  },
  {
    level: 1,
    title: 'Chief Materials Manager (Electrical)',
    rank: 'SAG Grade',
  },
  {
    level: 1,
    title: 'Chief Materials Manager (Civil)',
    rank: 'SAG Grade',
  },
  {
    level: 2,
    title: 'Senior Divisional Materials Manager',
    rank: 'JAG Grade',
    note: 'At each Division',
  },
  {
    level: 3,
    title: 'Divisional Materials Manager',
    rank: 'SG Grade',
    note: 'At each Division',
  },
  {
    level: 4,
    title: 'Assistant Materials Manager / Inspector',
    rank: 'JTS Grade',
    note: 'Field-level officers',
  },
];

function OrgBox({ node }) {
  const indents = ['ml-0', 'ml-6 sm:ml-12', 'ml-12 sm:ml-24', 'ml-18 sm:ml-36', 'ml-24 sm:ml-48'];
  const borderColors = [
    'border-railway-blue bg-railway-blue text-white',
    'border-blue-500 bg-blue-50 text-blue-900',
    'border-blue-400 bg-blue-50 text-blue-800',
    'border-blue-300 bg-white text-blue-700',
    'border-gray-300 bg-white text-gray-700',
  ];

  return (
    <div className={`${indents[node.level] || 'ml-0'} mb-3`}>
      <div
        className={`relative border-2 rounded-lg px-4 py-3 inline-block max-w-sm shadow-sm ${borderColors[node.level]}`}
      >
        {node.level > 0 && (
          <div className="absolute -left-4 top-1/2 -translate-y-1/2 w-4 border-t-2 border-gray-300" />
        )}
        <div className="font-semibold text-sm">{node.title}</div>
        <div className="text-xs opacity-75 mt-0.5">{node.rank}</div>
        {node.note && (
          <div className="text-xs italic opacity-60 mt-0.5">{node.note}</div>
        )}
      </div>
    </div>
  );
}

export default function OrgChart() {
  const [note, setNote] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    document.title = 'Organisation Chart — CR Stores';
    orgApi
      .getDetails()
      .then((res) => setNote(res.data.org_chart_note || ''))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      <PageHeader
        title="Organisation Chart"
        subtitle="Hierarchy of the Stores Department, Central Railway"
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'About' }, { label: 'Organisation Chart' }]}
      />
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {loading && <LoadingSpinner />}

        {note && (
          <div className="card mb-8 bg-blue-50 border-blue-200">
            <p className="text-gray-700 leading-relaxed text-sm">{note}</p>
          </div>
        )}

        <div className="card overflow-x-auto">
          <h2 className="text-lg font-semibold text-railway-blue mb-6">Organisational Hierarchy</h2>
          <div className="relative border-l-2 border-gray-200 pl-4">
            {chartData.map((node, i) => (
              <OrgBox key={i} node={node} />
            ))}
          </div>
        </div>

        <div className="card mt-6">
          <h3 className="font-semibold text-railway-blue mb-3">Grade Abbreviations</h3>
          <dl className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm">
            {[
              { abbr: 'PCMM', full: 'Principal Chief Materials Manager' },
              { abbr: 'CMM', full: 'Chief Materials Manager' },
              { abbr: 'SDMM', full: 'Senior Divisional Materials Manager' },
              { abbr: 'DMM', full: 'Divisional Materials Manager' },
              { abbr: 'AMM', full: 'Assistant Materials Manager' },
              { abbr: 'SAG', full: 'Senior Administrative Grade' },
              { abbr: 'JAG', full: 'Junior Administrative Grade' },
              { abbr: 'JTS', full: 'Junior Time Scale' },
            ].map(({ abbr, full }) => (
              <div key={abbr} className="bg-gray-50 rounded p-2">
                <dt className="font-semibold text-railway-blue">{abbr}</dt>
                <dd className="text-gray-500 text-xs mt-0.5">{full}</dd>
              </div>
            ))}
          </dl>
        </div>
      </main>
    </>
  );
}
