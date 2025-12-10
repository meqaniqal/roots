#!/bin/bash

# This script is a smart launcher for the Textractor-Ollama application on macOS.
# 1. It performs a one-time setup to permanently configure Ollama for web access.
# 2. On every run, it ensures any existing Ollama instance is shut down and
#    restarts it with the correct settings for the web app to connect.
# 3. It then launches the web application.

echo "--- Textractor-Ollama Launcher ---"

# --- Step 1: Check for Ollama command ---
if ! command -v ollama &> /dev/null; then
    echo "❌ Error: The 'ollama' command was not found."
    echo "Please ensure Ollama is installed and that its location (/usr/local/bin) is in your system's PATH."
    exit 1
fi

# --- Step 2: Perform one-time permanent configuration (if needed) ---

# Check if the permanent GUI App config is set.
if ! launchctl print-user/$UID | grep -q "OLLAMA_ORIGINS = \*"; then
    echo ""
    echo "--- First-time setup: Applying permanent CORS configuration for the Ollama App ---"
    echo "This requires administrator privileges to make the setting permanent for the menu bar app."
    
    # Use osascript for a graphical password prompt.
    osascript -e 'do shell script "launchctl config user setenv OLLAMA_ORIGINS \\"*\\"" with administrator privileges'
    
    if [ $? -eq 0 ]; then
        echo "✅ Permanent setting applied."
        echo "IMPORTANT: You must RESTART your Mac for the Ollama menu bar app to use this setting automatically."
    else
        echo "⚠️ Configuration cancelled or failed. The script will still work for this session, but the Ollama App won't be configured permanently."
    fi
fi

# Check if the permanent Terminal config is set.
SHELL_CONFIG_FILE=""
if [ -n "$ZSH_VERSION" ] || [ "$(ps -p $$ -o comm=)" = "zsh" ]; then
   SHELL_CONFIG_FILE="$HOME/.zshrc"
elif [ -n "$BASH_VERSION" ] || [ "$(ps -p $$ -o comm=)" = "bash" ]; then
   SHELL_CONFIG_FILE="$HOME/.profile"
else
   SHELL_CONFIG_FILE="$HOME/.profile"
fi

if ! grep -q "export OLLAMA_ORIGINS='*'" "$SHELL_CONFIG_FILE" 2>/dev/null; then
    echo ""
    echo "--- First-time setup: Applying permanent configuration for Terminal ---"
    echo "export OLLAMA_ORIGINS='*'" >> "$SHELL_CONFIG_FILE"
    echo "✅ Added setting to $SHELL_CONFIG_FILE for future terminal sessions."
fi


# --- Step 3: Ensure Ollama is running correctly for THIS session ---
echo ""
echo "--- Preparing Ollama for the current session ---"

echo "Stopping all existing Ollama instances to ensure a clean start..."
# Use pkill to gracefully quit the app, then stop the service.
# The '|| true' prevents the script from exiting if a process isn't found.
(pkill Ollama && echo "Ollama GUI App stopped.") || true
(launchctl stop ollama && echo "Ollama launchd service stopped.") || true
(pkill -f "ollama serve" && echo "Ollama serve process killed.") || true

# Wait a moment for processes to fully terminate.
sleep 2

echo "Starting a new Ollama server with the correct web access settings..."
# Set the environment variable for this script and any child processes.
export OLLAMA_ORIGINS='*'

# Start 'ollama serve' in the background.
# Redirect output to a log file in the same directory for debugging.
LOG_FILE="$(dirname "$0")/ollama-launcher.log"
ollama serve > "$LOG_FILE" 2>&1 &

# Give the server a moment to initialize.
sleep 3

# Check if the process started successfully.
if ! pgrep -f "ollama serve" > /dev/null; then
    echo "❌ Error: Failed to start the Ollama server."
    echo "Check the log file for details: $LOG_FILE"
    exit 1
fi

echo "✅ Ollama server is running correctly for this session."


# --- Step 4: Launch the web application ---
echo ""
echo "--- Launching Textractor-Ollama web interface ---"
open index.html

echo ""
echo "🚀 Launch complete. The application should open in your browser."
