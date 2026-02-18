import React from 'react';

export default function PageHeader({ title, subtitle, breadcrumbs }) {
  return (
    <div className="bg-railway-blue text-white py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {breadcrumbs && (
          <nav aria-label="Breadcrumb" className="mb-2">
            <ol className="flex items-center gap-2 text-sm text-blue-200">
              {breadcrumbs.map((crumb, i) => (
                <li key={i} className="flex items-center gap-2">
                  {i > 0 && <span>/</span>}
                  {crumb.href ? (
                    <a href={crumb.href} className="hover:text-white transition-colors">
                      {crumb.label}
                    </a>
                  ) : (
                    <span className="text-white">{crumb.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}
        <h1 className="text-2xl sm:text-3xl font-bold">{title}</h1>
        {subtitle && <p className="mt-1 text-blue-200 text-sm">{subtitle}</p>}
      </div>
    </div>
  );
}
