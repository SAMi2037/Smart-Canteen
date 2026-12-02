@echo off
title Professor Classroom Portal
cd /d "%~dp0"

echo ========================================================
echo   Launching Professor Classroom Portal (Google Classroom)
echo ========================================================
echo.

:: Detect Node / agy-node
set RUNNER=
where agy-node >nul 2>nul && set "RUNNER=agy-node"
if not defined RUNNER where node >nul 2>nul && set "RUNNER=node"
if not defined RUNNER if exist "%APPDATA%\Antigravity\bin\agy-node.cmd" set "RUNNER=%APPDATA%\Antigravity\bin\agy-node.cmd"

if not defined RUNNER (
    echo [ERROR] Neither agy-node nor node was found on your system.
    pause
    exit /b 1
)

echo Starting Professor Classroom server on http://localhost:3000 ...
start "" http://localhost:3000
call %RUNNER% "%~dp0server.js"
if %errorlevel% neq 0 (
    echo.
    echo Server stopped with an error code: %errorlevel%
    pause
)
