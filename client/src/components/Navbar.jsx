import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

const navLinks = [
  {
    label: 'Home',
    to: '/',
  },
  {
    label: 'About',
    children: [
      { label: 'Organisation Details', to: '/about/organisation' },
      { label: 'Organisation Chart', to: '/about/org-chart' },
      { label: 'Achievements', to: '/about/achievements' },
    ],
  },
  {
    label: 'Documents',
    children: [
      { label: 'Circulars', to: '/documents/circulars' },
      { label: 'Stores Instructions', to: '/documents/stores-instructions' },
      { label: 'Railway Board Instructions', to: '/documents/rb-instructions' },
      { label: 'JPOs', to: '/documents/jpos' },
    ],
  },
  {
    label: 'Officers',
    children: [
      { label: 'Officers & Contacts', to: '/officers' },
      { label: 'Posting & Transfer Orders', to: '/officers/transfer-orders' },
      { label: 'Work Distribution', to: '/officers/work-distribution' },
    ],
  },
  {
    label: 'Meetings & Inspections',
    children: [
      { label: 'Minutes of Meetings', to: '/meetings/minutes' },
      { label: 'Inspections', to: '/meetings/inspections' },
    ],
  },
];

function DropdownMenu({ items }) {
  return (
    <div className="absolute top-full left-0 mt-1 w-56 bg-white rounded-md shadow-lg border border-gray-200 z-50">
      {items.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-blue-50 hover:text-railway-blue transition-colors"
        >
          {item.label}
        </NavLink>
      ))}
    </div>
  );
}

function NavItem({ link }) {
  const [open, setOpen] = useState(false);

  if (!link.children) {
    return (
      <NavLink
        to={link.to}
        className={({ isActive }) =>
          `px-3 py-2 rounded-md text-sm font-medium transition-colors ${
            isActive ? 'text-railway-orange' : 'text-white hover:text-railway-orange'
          }`
        }
      >
        {link.label}
      </NavLink>
    );
  }

  return (
    <div
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button className="flex items-center gap-1 px-3 py-2 rounded-md text-sm font-medium text-white hover:text-railway-orange transition-colors">
        {link.label}
        <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
          <path
            fillRule="evenodd"
            d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
            clipRule="evenodd"
          />
        </svg>
      </button>
      {open && <DropdownMenu items={link.children} />}
    </div>
  );
}

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="bg-railway-blue shadow-md" role="navigation" aria-label="Main navigation">
      {/* Top bar */}
      <div className="bg-railway-blue border-b border-blue-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-3 text-white">
            <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center font-bold text-railway-blue text-sm">
              CR
            </div>
            <div className="hidden sm:block">
              <div className="text-xs text-blue-200 leading-tight">भारतीय रेल</div>
              <div className="font-bold text-sm leading-tight">Central Railway</div>
              <div className="text-xs text-blue-200 leading-tight">Stores Department</div>
            </div>
            <div className="sm:hidden font-bold">CR Stores</div>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <NavItem key={link.label} link={link} />
            ))}
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden text-white p-2 rounded-md hover:bg-blue-700"
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-blue-900 pb-4">
          {navLinks.map((link) =>
            link.children ? (
              <div key={link.label}>
                <div className="px-4 pt-3 pb-1 text-xs font-semibold text-blue-300 uppercase tracking-wider">
                  {link.label}
                </div>
                {link.children.map((child) => (
                  <NavLink
                    key={child.to}
                    to={child.to}
                    onClick={() => setMobileOpen(false)}
                    className="block px-6 py-2 text-sm text-white hover:bg-blue-800"
                  >
                    {child.label}
                  </NavLink>
                ))}
              </div>
            ) : (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => setMobileOpen(false)}
                className="block px-4 py-2 text-sm text-white hover:bg-blue-800"
              >
                {link.label}
              </NavLink>
            )
          )}
        </div>
      )}
    </nav>
  );
}
