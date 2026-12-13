@echo off
setlocal
cd /d "%~dp0"
title Build Surya Durgesh Portfolio

where node >nul 2>nul
if errorlevel 1 (
  echo Install Node.js LTS from https://nodejs.org/ first.
  pause
  exit /b 1
)

if not exist "node_modules" (
  call npm install
  if errorlevel 1 goto error
)

call npm run build
if errorlevel 1 goto error

echo.
echo Build completed. The deployable website is in the dist folder.
echo You can upload dist to Cloudflare Pages, Netlify, or another static host.
pause
exit /b 0

:error
echo.
echo Build failed. Please review the error above.
pause
exit /b 1
