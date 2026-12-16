@echo off
cd /d "%~dp0"
where node >nul 2>nul || (echo Instale Node.js 18 ou superior. & pause & exit /b 1)
if not exist node_modules\ws (call npm install || (pause & exit /b 1))
start "" "http://localhost:8080/?transport=usb"
call npm start
pause
