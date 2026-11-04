@echo off
cd /d "%~dp0" || exit /b 1
java -jar "target\ecommerce-system-0.0.1-SNAPSHOT.jar"
