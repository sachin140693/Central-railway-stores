import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-railway-blue text-white mt-auto" role="contentinfo">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center font-bold text-railway-blue text-sm">
                CR
              </div>
              <div>
                <div className="font-bold">Central Railway</div>
                <div className="text-sm text-blue-200">Stores Department</div>
              </div>
            </div>
            <p className="text-sm text-blue-200 leading-relaxed">
              Official portal for Central Railway Stores Department. Centralizing documents,
              contacts, and departmental information.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-3 text-sm uppercase tracking-wider text-blue-300">
              Quick Links
            </h3>
            <ul className="space-y-1.5 text-sm text-blue-200">
              <li>
                <Link to="/documents/circulars" className="hover:text-white transition-colors">
                  Circulars
                </Link>
              </li>
              <li>
                <Link to="/documents/stores-instructions" className="hover:text-white transition-colors">
                  Stores Instructions
                </Link>
              </li>
              <li>
                <Link to="/documents/jpos" className="hover:text-white transition-colors">
                  JPOs
                </Link>
              </li>
              <li>
                <Link to="/officers" className="hover:text-white transition-colors">
                  Officers & Contacts
                </Link>
              </li>
              <li>
                <Link to="/meetings/minutes" className="hover:text-white transition-colors">
                  Minutes of Meetings
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact / Admin */}
          <div>
            <h3 className="font-semibold mb-3 text-sm uppercase tracking-wider text-blue-300">
              Administration
            </h3>
            <ul className="space-y-1.5 text-sm text-blue-200">
              <li>
                <Link to="/about/organisation" className="hover:text-white transition-colors">
                  About the Department
                </Link>
              </li>
              <li>
                <Link to="/about/org-chart" className="hover:text-white transition-colors">
                  Organisation Chart
                </Link>
              </li>
              <li>
                <Link to="/admin" className="hover:text-white transition-colors">
                  Admin Panel
                </Link>
              </li>
            </ul>
            <div className="mt-4 text-xs text-blue-300">
              <p>Central Railway, Mumbai</p>
              <p>Ministry of Railways, Government of India</p>
            </div>
          </div>
        </div>

        <div className="border-t border-blue-800 mt-8 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-blue-300">
          <p>&copy; {new Date().getFullYear()} Central Railway Stores Department. All rights reserved.</p>
          <p>Content managed by Stores Department, Central Railway</p>
        </div>
      </div>
    </footer>
  );
}
