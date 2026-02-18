import React from 'react';

function formatDate(dateStr) {
  if (!dateStr) return '—';
  return new Date(dateStr).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

function ViewPdfButton({ filePath, originalName }) {
  if (!filePath) return <span className="text-gray-400 text-sm">No file</span>;
  return (
    <a
      href={`/uploads/${filePath}`}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1 text-sm text-railway-blue hover:text-railway-lightblue font-medium transition-colors"
      aria-label={`View PDF: ${originalName || filePath}`}
    >
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
        <path
          fillRule="evenodd"
          d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z"
          clipRule="evenodd"
        />
      </svg>
      View PDF
    </a>
  );
}

export default function DocumentTable({ documents, columns }) {
  if (!documents || documents.length === 0) {
    return (
      <div className="text-center py-12 text-gray-500">
        <svg className="w-12 h-12 mx-auto text-gray-300 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
        <p className="font-medium">No documents found</p>
        <p className="text-sm mt-1">Try adjusting your filters</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-gray-50 border-b border-gray-200">
            {columns.map((col) => (
              <th
                key={col.key}
                className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider"
              >
                {col.label}
              </th>
            ))}
            <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
              Document
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {documents.map((doc) => (
            <tr key={doc.id} className="hover:bg-gray-50 transition-colors">
              {columns.map((col) => (
                <td key={col.key} className="px-4 py-3 text-gray-700">
                  {col.key === 'dateIssued' ? (
                    formatDate(doc[col.key])
                  ) : col.key === 'subjectCategory' ? (
                    doc[col.key] ? (
                      <span className="badge bg-blue-100 text-blue-700">{doc[col.key]}</span>
                    ) : (
                      '—'
                    )
                  ) : (
                    doc[col.key] || '—'
                  )}
                </td>
              ))}
              <td className="px-4 py-3">
                <ViewPdfButton filePath={doc.filePath} originalName={doc.originalName} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export { formatDate, ViewPdfButton };
