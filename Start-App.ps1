# PowerShell Launcher for Professor Classroom Portal
Write-Host "========================================================" -ForegroundColor Cyan
Write-Host " Launching Professor Classroom Portal (Google Classroom) " -ForegroundColor Green
Write-Host "========================================================" -ForegroundColor Cyan

$runner = $null

if (Get-Command agy-node -ErrorAction SilentlyContinue) {
    $runner = "agy-node"
} elseif (Get-Command node -ErrorAction SilentlyContinue) {
    $runner = "node"
} elseif (Test-Path "$env:APPDATA\Antigravity\bin\agy-node.cmd") {
    $runner = "$env:APPDATA\Antigravity\bin\agy-node.cmd"
}

if (-not $runner) {
    Write-Host "ERROR: Neither agy-node nor node was found on your system." -ForegroundColor Red
    exit 1
}

Write-Host "Starting web server on http://localhost:3000..." -ForegroundColor Yellow
Start-Process "http://localhost:3000"
& $runner "$PSScriptRoot\server.js"
