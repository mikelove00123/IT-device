@echo off
title IT Device Lifecycle Hub (http://localhost:3000)
cd /d "%~dp0"
echo Starting IT Device Lifecycle Hub on http://localhost:3000/ ...
start "" "http://localhost:3000/"
node server.js
pause
