@echo off
echo Starting Infynux Academy Backend and Frontend...

start "Infynux Backend (Port 3001)" cmd /k "cd /d "%~dp0backend" && npm run start:dev"
start "Infynux Frontend" cmd /k "cd /d "%~dp0" && npm run dev"

echo Both servers are starting in separate windows.

