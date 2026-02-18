# PRD: Central Railway Stores Department Website

## Context

The Central Railway Stores Department currently lacks a unified digital presence for its staff and the public. Employees and stakeholders must rely on physical documents, emails, or informal channels to access circulars, instructions, officer contacts, and departmental orders. This website will serve as the official, always-accessible digital portal for the department — centralizing all organizational documents, contact information, and announcements in one searchable location.

---

## 1. Product Overview

**Product Name:** Central Railway Stores Department Portal
**Type:** Public-facing informational web portal with a CMS-based admin panel
**Primary Users:** Railway staff, department officers, and general public
**Access Model:** Fully public (no login required to browse); admin-only login for content management

---

## 2. Goals & Objectives

- Provide a centralized, searchable repository for all department documents
- Make officer contacts, org structure, and work distributions easily discoverable
- Allow admins to upload and manage content (PDFs, notices) without technical knowledge
- Ensure compliance with government portal standards (accessible, fast, mobile-friendly)

---

## 3. Target Audience

| User Type | Needs |
|-----------|-------|
| Railway staff | Find circulars, instructions, transfer orders, officer contacts |
| Officers & managers | View org chart, work distributions, meeting minutes |
| General public | Access department info, achievements, inspection reports |
| Department admin | Upload and manage all content via a dashboard |

---

## 4. Information Architecture (Sitemap)

```
/ (Home)
├── About
│   ├── Organisation Details
│   ├── Organisation Chart
│   └── Achievements & Good Work Done
├── Documents
│   ├── Stores Instructions
│   ├── Circulars
│   │   ├── Subject-wise
│   │   └── Date-wise
│   ├── Railway Board Instructions
│   └── JPOs (Joint Procurement Orders)
├── Officers
│   ├── Officers Details & Contacts
│   ├── Posting & Transfer Orders
│   └── Work Distribution
├── Meetings & Inspections
│   ├── Minutes of Meetings
│   └── Inspections
└── Admin (protected route)
    └── CMS Dashboard
```

---

## 5. Functional Requirements

### 5.1 Public Portal Pages

#### Home Page
- Department name, logo, and banner
- Quick links to key sections (Circulars, Officers, JPOs)
- Latest notices/announcements ticker or card list (most recently uploaded)
- Navigation bar with all main sections

#### About
- Organisation details: department history, jurisdiction, mandate
- Organisation chart: visual hierarchy chart (image or interactive tree)
- Achievements & good work: cards or list with title, description, date, optional PDF

#### Documents — Circulars
- Unified document listing for circulars
- Filter by: Subject/Category and Date range
- Each entry shows: title, subject, date issued, issuing authority, [View PDF] button
- Paginated results (20 per page)

#### Documents — Stores Instructions
- Indexed list of stores instruction documents
- Filter by subject and date
- Each entry: instruction number, title, date, [View PDF] button

#### Documents — Railway Board Instructions
- List of instructions issued by Railway Board
- Filter by subject and date
- Each entry: reference number, subject, date, [View PDF] button

#### Documents — JPOs (Joint Procurement Orders)
- List of JPOs
- Filter by subject and date
- Each entry: JPO number, subject, date, participating organizations, [View PDF] button

#### Officers Details & Contacts
- Table/cards showing: Name, Designation, Department, Phone, Email, Office location
- Searchable by name or designation

#### Posting & Transfer Orders
- List of orders with: officer name, from posting, to posting, order date, [View PDF] button
- Filter by date range

#### Work Distribution
- Section-wise or officer-wise work allocation
- Admin can upload updated work distribution PDFs

#### Minutes of Meetings
- Chronological list of meeting minutes
- Each entry: meeting title/subject, date, [View PDF] button
- Filter by date range

#### Inspections
- List of inspection reports
- Each entry: inspection type, location, date, [View PDF] button
- Filter by date range

---

### 5.2 Admin Panel (CMS Dashboard)

**Access:** Login with username + password (JWT-based auth)

Modules:
1. Circulars
2. Stores Instructions
3. Railway Board Instructions
4. JPOs
5. Achievements
6. Posting & Transfer Orders
7. Work Distribution
8. Minutes of Meetings
9. Inspections
10. Officers (add/edit/remove officer profile and contact)
11. Organisation Details (editable rich text)

---

## 6. Technical Architecture

| Layer | Technology |
|-------|-----------|
| Frontend | React (Vite), React Router, TailwindCSS |
| Backend | Node.js, Express.js |
| Database | PostgreSQL (via Prisma ORM) |
| File storage | Local `/uploads` |
| Auth (admin) | JWT + bcrypt |
| PDF viewing | Browser native (open in new tab) |

---

## 7. Database Schema

```sql
documents (
  id, type ENUM(...), title, reference_number, subject_category,
  date_issued, issuing_authority, file_path, created_at, updated_at
)

officers (
  id, name, designation, department, phone, email,
  office_location, display_order, created_at, updated_at
)

admin_users (
  id, username, password_hash, created_at
)
```

---

## 8. Development Phases

1. **Phase 1:** Foundation — scaffolding, DB, auth, file upload
2. **Phase 2:** Admin CMS — all CRUD modules
3. **Phase 3:** Public Portal — all listing/detail pages
4. **Phase 4:** Polish — mobile, accessibility, deployment
