import React from 'react';

const SUBJECT_CATEGORIES = [
  'Procurement',
  'HR / Personnel',
  'Finance & Accounts',
  'Safety',
  'Stores Operations',
  'Tender & Contracts',
  'IT & Systems',
  'General Administration',
  'Policy',
  'Training',
  'Other',
];

export default function DocumentFilters({ filters, onChange, onReset }) {
  const handleChange = (key, value) => {
    onChange({ ...filters, [key]: value });
  };

  return (
    <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 mb-6">
      <div className="flex flex-wrap items-end gap-3">
        {/* Subject filter */}
        <div className="flex-1 min-w-[160px]">
          <label className="form-label" htmlFor="filter-subject">
            Subject / Category
          </label>
          <select
            id="filter-subject"
            className="form-select"
            value={filters.subject || ''}
            onChange={(e) => handleChange('subject', e.target.value)}
          >
            <option value="">All Subjects</option>
            {SUBJECT_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        {/* Date from */}
        <div className="flex-1 min-w-[140px]">
          <label className="form-label" htmlFor="filter-from">
            From Date
          </label>
          <input
            id="filter-from"
            type="date"
            className="form-input"
            value={filters.from || ''}
            onChange={(e) => handleChange('from', e.target.value)}
          />
        </div>

        {/* Date to */}
        <div className="flex-1 min-w-[140px]">
          <label className="form-label" htmlFor="filter-to">
            To Date
          </label>
          <input
            id="filter-to"
            type="date"
            className="form-input"
            value={filters.to || ''}
            onChange={(e) => handleChange('to', e.target.value)}
          />
        </div>

        {/* Search */}
        <div className="flex-1 min-w-[180px]">
          <label className="form-label" htmlFor="filter-search">
            Search
          </label>
          <input
            id="filter-search"
            type="text"
            placeholder="Title, reference no..."
            className="form-input"
            value={filters.search || ''}
            onChange={(e) => handleChange('search', e.target.value)}
          />
        </div>

        {/* Reset */}
        <div>
          <button onClick={onReset} className="btn-secondary btn-sm whitespace-nowrap">
            Reset Filters
          </button>
        </div>
      </div>
    </div>
  );
}

export { SUBJECT_CATEGORIES };
