#!/bin/bash
set -e

echo "=========================================="
echo " Central Railway Stores Department Portal"
echo " Setup Script"
echo "=========================================="
echo

echo "[1/4] Installing server dependencies..."
cd server
npm install

echo
echo "[2/4] Installing client dependencies..."
cd ../client
npm install

echo
echo "[3/4] Generating Prisma client..."
cd ../server
npx prisma generate

echo
echo "[4/4] Running database migrations..."
npx prisma migrate dev --name init

echo
echo "Seeding database with default data..."
npm run seed

echo
echo "=========================================="
echo " Setup Complete!"
echo "=========================================="
echo
echo "Default admin credentials:"
echo "  Username: admin"
echo "  Password: admin123"
echo
echo "IMPORTANT: Change the admin password after first login!"
echo
echo "To start the application:"
echo "  Terminal 1: cd server && npm run dev"
echo "  Terminal 2: cd client && npm run dev"
echo
echo "URLs:"
echo "  Public portal: http://localhost:5173"
echo "  Admin panel:   http://localhost:5173/admin"
echo "  API health:    http://localhost:5000/api/health"
