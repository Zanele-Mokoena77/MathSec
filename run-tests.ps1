# MathSec Test Script

# Stop on first error
$ErrorActionPreference = "Stop"

Write-Host "Starting MathSec test process..." -ForegroundColor Green

# Step 1: Install dependencies if needed
if (-not (Test-Path "./node_modules")) {
    Write-Host "Installing dependencies..." -ForegroundColor Cyan
    npm install
}

# Step 2: Run tests
Write-Host "Running tests..." -ForegroundColor Cyan
npm test

# Check if tests passed
if ($LASTEXITCODE -eq 0) {
    Write-Host "All tests passed successfully!" -ForegroundColor Green
} else {
    Write-Host "Tests failed! Please fix the issues before deploying." -ForegroundColor Red
}