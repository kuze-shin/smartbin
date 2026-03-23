@echo off
REM Trash Bin Monitoring System - Startup Script
REM This script starts Flask backend and Sensor Reader in separate windows

echo ===================================
echo Trash Bin Monitoring System
echo ===================================
echo.

REM Check if Python is installed
python --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Python is not installed or not in PATH
    echo Please install Python and try again
    pause
    exit /b 1
)

REM Change to script directory
cd /d "%~dp0"

REM Start Flask Backend in new window
echo Starting Flask Backend...
start "Flask Backend" cmd /k "python main.py"

REM Wait for Flask to start
timeout /t 3

REM Start Sensor Reader in new window
echo Starting Sensor Reader...
start "Sensor Reader" cmd /k "python sensor_reader.py"

echo.
echo ===================================
echo System Starting...
echo ===================================
echo.
echo Flask Backend:  http://localhost:5000
echo Open this in your browser
echo.
echo Two new windows should open:
echo 1. Flask Backend (port 5000)
echo 2. Sensor Reader (Arduino communication)
echo.
echo To stop the system, close both windows.
echo.
pause
