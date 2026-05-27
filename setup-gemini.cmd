@REM ============================================================
@REM WheelBro Backend - Gemini API Setup Script (Windows)
@REM ============================================================
@REM This script sets up environment variables and starts the backend
@REM with Gemini API support.
@REM
@REM USAGE: 
@REM   setup-gemini.cmd [YOUR_API_KEY]
@REM
@REM If no key is provided, it attempts to read from .env file.
@REM ============================================================

@echo off
setlocal enabledelayedexpansion

set ROOT_DIR=%~dp0
set ENV_FILE=%ROOT_DIR%.env
set GEMINI_API_KEY=%~1

REM 1. Try to load from argument first
if "!GEMINI_API_KEY!"=="" (
    REM 2. Try to load from .env file if it exists
    if exist "!ENV_FILE!" (
        echo 📄 Loading configuration from .env...
        for /f "usebackq tokens=1,2 delims==" %%a in ("!ENV_FILE!") do (
            if "%%a"=="GEMINI_API_KEY" set GEMINI_API_KEY=%%b
            if "%%a"=="BACKEND_PORT" set BACKEND_PORT=%%b
        )
    )
)

REM 3. If still empty, show error and help
if "!GEMINI_API_KEY!"=="" (
    echo.
    echo ❌ ERROR: Gemini API key not found!
    echo.
    echo Please either:
    echo   1. Provide it as an argument:  setup-gemini.cmd AIzaSy_...
    echo   2. Or set it in your .env file: GEMINI_API_KEY=AIzaSy_...
    echo.
    echo To get your free API key:
    echo   Visit: https://aistudio.google.com/app/apikey
    echo.
    pause
    exit /b 1
)

if "!BACKEND_PORT!"=="" set BACKEND_PORT=8080

echo.
echo ✅ Starting WheelBro Backend with Gemini API...
echo.
echo Configuration:
echo   - API Key: !GEMINI_API_KEY:~0,10!... (hidden for security)
echo   - Model: gemini-pro
echo   - Port: !BACKEND_PORT!
echo.

REM Set environment variable for this session
set GEMINI_API_KEY=!GEMINI_API_KEY!
set BACKEND_PORT=!BACKEND_PORT!

REM Navigate to backend directory
cd /d "%ROOT_DIR%WheelBro-Backend\wheel_backend"

if not exist "mvnw.cmd" (
    echo ❌ ERROR: mvnw.cmd not found in WheelBro-Backend\wheel_backend
    echo Check your directory structure.
    pause
    exit /b 1
)

REM Start backend
echo Starting Spring Boot application...
echo.
call mvnw.cmd spring-boot:run

pause
