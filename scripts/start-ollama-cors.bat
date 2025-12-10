@echo off
setlocal

:: This script acts as a launcher for the Textractor-Ollama application.
:: It checks for and applies the necessary Ollama CORS configuration on the first run,
:: then ensures Ollama is running and opens the application in your browser.

set "CONFIG_NEEDED=true"

:: --- Step 1: Check if configuration is needed ---
echo --- Checking Ollama CORS configuration ---
for /f "tokens=2,*" %%a in ('reg query HKCU\Environment /v OLLAMA_ORIGINS 2^>nul') do (
    if "%%b"=="*" (
        echo Persistent variable is already set correctly.
        set "CONFIG_NEEDED=false"
    )
)

:: --- Step 2: Apply configuration if needed ---
if %CONFIG_NEEDED%==true (
    echo.
    echo --- First-time setup: Configuring Ollama for CORS ---

    echo Stopping any running Ollama instance to apply new settings...
    taskkill /F /IM ollama.exe /T > nul 2>&1
    if %errorlevel% equ 0 (
        echo Ollama process stopped.
    ) else (
        echo No running Ollama process found.
    )
    timeout /t 2 /nobreak > nul

    echo Setting persistent environment variable...
    setx OLLAMA_ORIGINS "*"
    echo Persistent variable OLLAMA_ORIGINS has been set.
    echo NOTE: You may need to log out and back in for the Ollama GUI app to use this setting.
    echo.
)

:: --- Step 3: Ensure Ollama is running ---
echo.
echo --- Checking Ollama server status ---
tasklist /FI "IMAGENAME eq ollama.exe" 2>NUL | find /I /N "ollama.exe">NUL
if "%ERRORLEVEL%"=="1" (
    echo Ollama is not running. Starting it now...
    :: Set for current session
    set OLLAMA_ORIGINS=*
    :: Start in the background without a new window, logging output
    start /B "Ollama Server" ollama serve > ollama-launcher.log 2>&1
    echo Ollama server started in the background.
    timeout /t 2 /nobreak > nul
) else (
    echo An Ollama process is already running. The launcher will rely on it.
)

:: --- Step 4: Launch the web application ---
echo.
echo --- Launching Textractor-Ollama ---
start "" "index.html"

echo.
echo [SUCCESS] The application should open in your browser.
echo This window can be closed.

endlocal
pause
