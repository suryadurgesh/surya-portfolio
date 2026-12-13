@echo off
setlocal
cd /d "%~dp0"
title Surya Durgesh - SAP Integration Portfolio

where node >nul 2>nul
if errorlevel 1 (
  echo Node.js is not installed.
  echo Install the current Node.js LTS release from https://nodejs.org/
  pause
  exit /b 1
)

if not exist "node_modules" (
  echo First-time setup: installing project dependencies...
  call npm install
  if errorlevel 1 (
    echo Dependency installation failed. Check your internet connection and try again.
    pause
    exit /b 1
  )
)

echo Starting your portfolio...
start "" http://localhost:5173
call npm run dev
pause
