@echo off
echo ========================================================
echo   STARLIGHT CINEMA LIVE - PROJECT RUNNER
echo ========================================================
echo.
echo 1. Navigating to the Venue application folder...
cd /d "c:\Users\DELL\promptwar\venue"

echo 2. Ensuring the application is built...
call npm run build

echo.
echo ========================================================
echo The application is ready. Starting the local server...
echo ========================================================
echo.
echo *** PLEASE LEAVE THIS BLACK WINDOW OPEN ***
echo.
echo The browser will now open automatically to:
echo http://localhost:5000
echo.

start http://localhost:5000
npx vite --port 5000 --host 0.0.0.0 --strictPort
