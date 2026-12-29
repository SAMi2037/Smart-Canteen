Write-Host "========================================================" -ForegroundColor Green
Write-Host "  SmartCanteen - QR-Based Cafeteria Ordering System" -ForegroundColor White
Write-Host "========================================================" -ForegroundColor Green
Write-Host ""
Write-Host "Starting Vite development server on http://localhost:5173..." -ForegroundColor Cyan

Set-Location -Path "$PSScriptRoot"
if (-not (Test-Path node_modules)) { npm install }
Start-Process "http://localhost:5173"
npm run dev
