# MathSec Deployment Script

# Stop on first error
$ErrorActionPreference = "Stop"

Write-Host "Starting MathSec deployment process..." -ForegroundColor Green

# Step 1: Install dependencies
Write-Host "Installing dependencies..." -ForegroundColor Cyan
npm install

# Step 2: Run tests
Write-Host "Running tests..." -ForegroundColor Cyan
npm test

# Check if tests passed
if ($LASTEXITCODE -ne 0) {
    Write-Host "Tests failed! Deployment aborted." -ForegroundColor Red
    exit 1
}

# Step 3: Build the application
Write-Host "Building the application..." -ForegroundColor Cyan
npm run build

# Check if build succeeded
if ($LASTEXITCODE -ne 0) {
    Write-Host "Build failed! Deployment aborted." -ForegroundColor Red
    exit 1
}

# Step 4: Prepare for deployment
Write-Host "Preparing for deployment..." -ForegroundColor Cyan

# Create a deployment directory if it doesn't exist
$deployDir = "./deploy"
if (-not (Test-Path $deployDir)) {
    New-Item -ItemType Directory -Path $deployDir | Out-Null
}

# Copy the built files to the deployment directory
Write-Host "Copying files to deployment directory..." -ForegroundColor Cyan
Copy-Item -Path "./.next/*" -Destination "$deployDir/" -Recurse -Force
Copy-Item -Path "./public/*" -Destination "$deployDir/public/" -Recurse -Force

# Copy necessary configuration files
Copy-Item -Path "./next.config.mjs" -Destination "$deployDir/" -Force
Copy-Item -Path "./package.json" -Destination "$deployDir/" -Force

# Step 5: Deployment complete
Write-Host "Deployment preparation complete!" -ForegroundColor Green
Write-Host "The application is ready for deployment in the '$deployDir' directory." -ForegroundColor Green
Write-Host "To deploy to production, upload the contents of the '$deployDir' directory to your hosting provider." -ForegroundColor Yellow

# Optional: Instructions for different deployment targets
Write-Host "
Deployment Options:" -ForegroundColor Cyan
Write-Host "1. Vercel: Run 'vercel --prod' to deploy to Vercel" -ForegroundColor White
Write-Host "2. Netlify: Run 'netlify deploy --prod' to deploy to Netlify" -ForegroundColor White
Write-Host "3. AWS Amplify: Run 'amplify publish' to deploy to AWS Amplify" -ForegroundColor White
Write-Host "4. Manual: Upload the contents of the '$deployDir' directory to your web server" -ForegroundColor White