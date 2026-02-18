import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { documentsApi } from '../api';

const DOC_TYPE_LABELS = {
  circular: 'Circular',
  stores_instruction: 'Stores Instruction',
  rb_instruction: 'RB Instruction',
  jpo: 'JPO',
  achievement: 'Achievement',
  transfer_order: 'Transfer Order',
  work_distribution: 'Work Distribution',
  meeting_minutes: 'Meeting Minutes',
  inspection: 'Inspection',
};

const DOC_TYPE_COLORS = {
  circular: 'bg-blue-100 text-blue-700',
  stores_instruction: 'bg-green-100 text-green-700',
  rb_instruction: 'bg-purple-100 text-purple-700',
  jpo: 'bg-orange-100 text-orange-700',
  achievement: 'bg-yellow-100 text-yellow-700',
  transfer_order: 'bg-red-100 text-red-700',
  meeting_minutes: 'bg-indigo-100 text-indigo-700',
  inspection: 'bg-pink-100 text-pink-700',
  work_distribution: 'bg-teal-100 text-teal-700',
};

const quickLinks = [
  { label: 'Circulars', to: '/documents/circulars', icon: '📄', desc: 'Department circulars by subject & date' },
  { label: 'Stores Instructions', to: '/documents/stores-instructions', icon: '📋', desc: 'Indexed stores instruction documents' },
  { label: 'JPOs', to: '/documents/jpos', icon: '🤝', desc: 'Joint Procurement Orders' },
  { label: 'Officers & Contacts', to: '/officers', icon: '👤', desc: 'Officer directory with contact info' },
  { label: 'Meeting Minutes', to: '/meetings/minutes', icon: '📝', desc: 'Minutes of department meetings' },
  { label: 'Inspections', to: '/meetings/inspections', icon: '🔍', desc: 'Inspection reports and findings' },
];

export default function Home() {
  const [latest, setLatest] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    document.title = 'Central Railway Stores Department';
    documentsApi
      .getLatest()
      .then((res) => setLatest(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <main>
      {/* Hero Banner */}
      <section
        className="relative bg-railway-blue text-white"
        style={{
          background: 'linear-gradient(135deg, #003580 0%, #0056b3 50%, #003580 100%)',
        }}
        aria-label="Department banner"
      >
        <div className="absolute inset-0 opacity-10">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                'repeating-linear-gradient(45deg, transparent, transparent 40px, rgba(255,255,255,.05) 40px, rgba(255,255,255,.05) 80px)',
            }}
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 text-center">
          <div className="flex justify-center mb-6">
            <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center font-bold text-railway-blue text-2xl shadow-lg">
              CR
            </div>
          </div>
          <div className="text-sm text-blue-200 mb-2 tracking-wider uppercase">भारतीय रेल | Indian Railways</div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-3">
            Central Railway
          </h1>
          <h2 className="text-xl sm:text-2xl font-semibold text-railway-gold mb-4">
            Stores Department
          </h2>
          <p className="text-base sm:text-lg text-blue-100 max-w-2xl mx-auto leading-relaxed">
            Official portal for circulars, departmental instructions, officer contacts, and procurement orders.
            All information in one place, accessible anytime.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/documents/circulars" className="bg-white text-railway-blue px-6 py-2.5 rounded-full font-semibold hover:bg-blue-50 transition-colors text-sm">
              Browse Circulars
            </Link>
            <Link to="/officers" className="bg-transparent text-white border border-white px-6 py-2.5 rounded-full font-semibold hover:bg-white/10 transition-colors text-sm">
              Find Officers
            </Link>
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12" aria-label="Quick links">
        <h2 className="section-title">Quick Access</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {quickLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="card hover:shadow-md hover:border-railway-blue transition-all group"
            >
              <div className="flex items-start gap-3">
                <span className="text-3xl" aria-hidden="true">{link.icon}</span>
                <div>
                  <h3 className="font-semibold text-railway-blue group-hover:text-railway-lightblue transition-colors">
                    {link.label}
                  </h3>
                  <p className="text-sm text-gray-500 mt-0.5">{link.desc}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Latest Notices */}
      <section className="bg-gray-100 py-12" aria-label="Latest notices">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="section-title mb-0">Latest Notices</h2>
            <Link to="/documents/circulars" className="text-sm text-railway-blue hover:underline font-medium">
              View all →
            </Link>
          </div>

          {loading ? (
            <div className="space-y-3">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="card animate-pulse">
                  <div className="h-4 bg-gray-200 rounded w-3/4 mb-2" />
                  <div className="h-3 bg-gray-200 rounded w-1/2" />
                </div>
              ))}
            </div>
          ) : latest.length === 0 ? (
            <div className="card text-center text-gray-500 py-10">
              <p>No notices available yet.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {latest.map((doc) => (
                <div key={doc.id} className="card hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between gap-4 flex-wrap">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap mb-1">
                        <span
                          className={`badge ${DOC_TYPE_COLORS[doc.type] || 'bg-gray-100 text-gray-600'}`}
                        >
                          {DOC_TYPE_LABELS[doc.type] || doc.type}
                        </span>
                        {doc.subjectCategory && (
                          <span className="badge bg-gray-100 text-gray-600">
                            {doc.subjectCategory}
                          </span>
                        )}
                      </div>
                      <p className="font-medium text-gray-800 truncate">{doc.title}</p>
                      <p className="text-xs text-gray-500 mt-1">
                        {doc.issuingAuthority && `${doc.issuingAuthority} · `}
                        {doc.dateIssued
                          ? new Date(doc.dateIssued).toLocaleDateString('en-IN', {
                              day: '2-digit',
                              month: 'short',
                              year: 'numeric',
                            })
                          : 'Date not specified'}
                      </p>
                    </div>
                    {doc.filePath && (
                      <a
                        href={`/uploads/${doc.filePath}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-secondary btn-sm shrink-0"
                        aria-label={`View PDF: ${doc.title}`}
                      >
                        View PDF
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* About snippet */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12" aria-label="About department">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="section-title">About the Department</h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              The Stores Department of Central Railway is responsible for procurement, storage, and
              distribution of materials required for railway operations. It serves as the backbone
              of supply chain management, ensuring timely availability of critical components.
            </p>
            <Link to="/about/organisation" className="btn-primary inline-block">
              Learn More
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { label: 'Document Types', value: '9+', sub: 'Categories of official documents' },
              { label: 'Officers', value: '50+', sub: 'Officers across all divisions' },
              { label: 'Divisions', value: '5', sub: 'Divisions under Central Railway' },
              { label: 'Transparent', value: '100%', sub: 'Public access to all circulars' },
            ].map((stat) => (
              <div key={stat.label} className="card text-center">
                <div className="text-3xl font-bold text-railway-blue">{stat.value}</div>
                <div className="font-semibold text-gray-700 text-sm mt-1">{stat.label}</div>
                <div className="text-xs text-gray-400 mt-0.5">{stat.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
