@echo off
echo ==========================================
echo  Central Railway Stores Department Portal
echo  Setup Script
echo ==========================================
echo.

echo [1/4] Installing server dependencies...
cd server
call npm install
if errorlevel 1 (
    echo ERROR: Failed to install server dependencies
    pause
    exit /b 1
)

echo.
echo [2/4] Installing client dependencies...
cd ..\client
call npm install
if errorlevel 1 (
    echo ERROR: Failed to install client dependencies
    pause
    exit /b 1
)

echo.
echo [3/4] Generating Prisma client...
cd ..\server
call npx prisma generate
if errorlevel 1 (
    echo ERROR: Failed to generate Prisma client
    echo Make sure your DATABASE_URL in .env is correct
    pause
    exit /b 1
)

echo.
echo [4/4] Running database migrations...
call npx prisma migrate dev --name init
if errorlevel 1 (
    echo ERROR: Failed to run migrations
    echo Make sure PostgreSQL is running and DATABASE_URL is correct
    pause
    exit /b 1
)

echo.
echo Seeding database with default data...
call npm run seed

echo.
echo ==========================================
echo  Setup Complete!
echo ==========================================
echo.
echo Default admin credentials:
echo   Username: admin
echo   Password: admin123
echo.
echo IMPORTANT: Change the admin password after first login!
echo.
echo To start the application:
echo   1. Open Terminal 1: cd server ^&^& npm run dev
echo   2. Open Terminal 2: cd client ^&^& npm run dev
echo.
echo URLs:
echo   Public portal: http://localhost:5173
echo   Admin panel:   http://localhost:5173/admin
echo   API:           http://localhost:5000/api/health
echo.
pause
