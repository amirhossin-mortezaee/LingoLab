@echo off
setlocal
cd /d "%~dp0"
title LingoLab - local server
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js is not installed. Install it from https://nodejs.org and try again.
  pause
  exit /b 1
)
node "tools\launch.js"
if errorlevel 1 pause
