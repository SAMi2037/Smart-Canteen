@echo off
title SmartCanteen - Frontend Server
cd /d "%~dp0\frontend"
echo ========================================================
echo   SmartCanteen - QR-Based Cafeteria Ordering System
echo ========================================================
echo.
echo Starting Vite development server on http://localhost:5173...
echo.
start http://localhost:5173
npm run dev
pause
