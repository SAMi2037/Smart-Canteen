@echo off
title SmartCanteen - Frontend Server
cd /d "%~dp0"
echo ========================================================
echo   SmartCanteen - QR-Based Cafeteria Ordering System
echo ========================================================
echo.
echo Starting Vite development server on http://localhost:5173...
echo.
if not exist node_modules call npm install
start http://localhost:5173
npm run dev
pause
