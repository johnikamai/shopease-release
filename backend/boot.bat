@echo off
cd /d "%~dp0" || exit /b 1
start /B java -jar "target\ecommerce-system-0.0.1-SNAPSHOT.jar" > backend_console.log 2>&1
