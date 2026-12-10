@echo off
title IT Asset Hub - Vercel Cloud Auto-Sync
cd /d "%~dp0"
echo Starting OneDrive -> Vercel Cloud Auto-Sync (Read-Only)...
node sync_to_vercel.js --watch
pause
