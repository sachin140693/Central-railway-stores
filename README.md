# Central Railway Stores Department Portal

Official web portal for the Central Railway Stores Department — providing centralized access to circulars, departmental instructions, officer contacts, and procurement orders.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, Vite, React Router v6, TailwindCSS |
| Backend | Node.js, Express.js |
| Database | PostgreSQL (via Prisma ORM) |
| File storage | Local `/server/uploads/` directory |
| Auth | JWT + bcrypt (admin only) |

---

## Project Structure

```
/
├── client/          React frontend (Vite)
│   ├── src/
│   │   ├── pages/       Route-level components
│   │   ├── components/  Shared UI components
│   │   ├── api/         Axios API helpers
│   │   └── context/     React context (AuthContext)
├── server/          Node.js + Express backend
│   ├── routes/          API route handlers
│   ├── middleware/      JWT auth middleware
│   ├── prisma/          Schema + seed
│   └── uploads/         PDF file storage
└── prd.md           Product Requirements Document
```

---

## Prerequisites

- Node.js v18+
- PostgreSQL database
- npm

---

## Setup

### 1. Clone and install dependencies

```bash
# Install server dependencies
cd server
npm install

# Install client dependencies
cd ../client
npm install
```

### 2. Configure environment

```bash
cd server
cp .env.example .env
```

Edit `.env` and set:
```
DATABASE_URL="postgresql://USER:PASSWORD@localhost:5432/cr_stores"
JWT_SECRET="your-strong-random-secret"
PORT=5000
CLIENT_URL="http://localhost:5173"
```

### 3. Set up database

```bash
cd server

# Generate Prisma client
npx prisma generate

# Run migrations (creates all tables)
npx prisma migrate dev --name init

# Seed with default admin and sample data
npm run seed
```

**Default admin credentials:**
- Username: `admin`
- Password: `admin123`

> **Important:** Change the password immediately after first login!

### 4. Start development servers

```bash
# Terminal 1 — Backend
cd server
npm run dev

# Terminal 2 — Frontend
cd client
npm run dev
```

- Frontend: http://localhost:5173
- Backend API: http://localhost:5000
- Admin panel: http://localhost:5173/admin

---

## Key URLs

### Public Portal
| Page | URL |
|------|-----|
| Home | `/` |
| Organisation Details | `/about/organisation` |
| Organisation Chart | `/about/org-chart` |
| Achievements | `/about/achievements` |
| Circulars | `/documents/circulars` |
| Stores Instructions | `/documents/stores-instructions` |
| RB Instructions | `/documents/rb-instructions` |
| JPOs | `/documents/jpos` |
| Officers & Contacts | `/officers` |
| Transfer Orders | `/officers/transfer-orders` |
| Work Distribution | `/officers/work-distribution` |
| Meeting Minutes | `/meetings/minutes` |
| Inspections | `/meetings/inspections` |

### Admin Panel
| Page | URL |
|------|-----|
| Login | `/admin/login` |
| Dashboard | `/admin` |
| Manage Circulars | `/admin/circulars` |
| Manage Officers | `/admin/officers` |
| Edit Org Details | `/admin/org` |
| ... and more | `/admin/[section]` |

---

## API Endpoints

### Public
```
GET /api/documents/circulars          ?subject=&from=&to=&search=&page=
GET /api/documents/stores-instructions
GET /api/documents/rb-instructions
GET /api/documents/jpos
GET /api/documents/achievements
GET /api/documents/transfer-orders
GET /api/documents/work-distribution
GET /api/documents/meeting-minutes
GET /api/documents/inspections
GET /api/documents/latest
GET /api/officers                      ?search=
GET /api/org
```

### Admin (require Bearer JWT)
```
POST /api/admin/auth/login
GET  /api/admin/auth/me

GET    /api/admin/documents/:type
POST   /api/admin/documents/:type        (multipart/form-data with PDF)
PUT    /api/admin/documents/:type/:id
DELETE /api/admin/documents/:type/:id

GET    /api/admin/officers
POST   /api/admin/officers
PUT    /api/admin/officers/:id
DELETE /api/admin/officers/:id

GET  /api/admin/org
PUT  /api/admin/org/:key
```

---

## Production Deployment

### Build frontend
```bash
cd client
npm run build
# Output in client/dist/
```

### Serve with Nginx + PM2
```nginx
server {
    listen 80;
    server_name your-domain.com;

    # Serve React app
    root /path/to/client/dist;
    index index.html;
    try_files $uri $uri/ /index.html;

    # Proxy API calls
    location /api/ {
        proxy_pass http://localhost:5000;
    }

    # Serve uploads
    location /uploads/ {
        alias /path/to/server/uploads/;
    }
}
```

```bash
# Start server with PM2
cd server
pm2 start index.js --name cr-stores-api
pm2 save
```

---

## Security Notes

- Admin routes are protected by JWT middleware (24h expiry)
- File uploads restricted to PDF MIME type only
- Maximum upload size: 20 MB
- No public write access to any endpoint
- Change default admin password immediately after setup

---

## Verification Checklist

- [ ] Log in to admin panel → upload a circular → verify it appears on `/documents/circulars`
- [ ] Test subject and date filters on circulars page
- [ ] Click "View PDF" → verify PDF opens in new tab
- [ ] Add officer → verify on `/officers` → edit → delete
- [ ] Try `/api/admin/circulars` without token → verify 401
- [ ] Test on mobile viewport (375px) — no overflow
