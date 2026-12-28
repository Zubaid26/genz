@echo off
rem Starts the whole Gen-Z Threads stack, each part in its own window.
rem ngrok is not started here: it runs from your own ngrok config.

start "Gen-Z Try-On model (port 2100)" /D "%~dp0fashn-vton-1.5" cmd /k ".venv\Scripts\python.exe -m uvicorn tryon_server:app --host 0.0.0.0 --port 2100"
start "Gen-Z Backend (port 5000)" /D "%~dp0server" cmd /k "npm run dev"
start "Gen-Z Frontend (port 5173)" /D "%~dp0client" cmd /k "npm run dev"

echo Started: Try-On model (2100), Backend (5000), Frontend (5173).
echo Open http://localhost:5173 once the frontend window says "ready".
echo Close a window (or press Ctrl+C in it) to stop that part.
