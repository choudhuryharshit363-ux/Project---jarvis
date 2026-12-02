# JARVIS Starter — Build 0.1

A cross-platform web/PWA starter interface for a personal assistant.

## Run locally
The easiest way is to use VS Code with the Live Server extension:
1. Open this folder in VS Code.
2. Install the **Live Server** extension.
3. Right-click `index.html` and choose **Open with Live Server**.

You can also run a local server with Python:
```bash
python -m http.server 8000
```
Then open `http://localhost:8000`.

## Current features
- Responsive desktop/mobile interface
- Local demo chat replies (not connected to an AI model yet)
- Browser speech recognition when supported
- Browser text-to-speech when supported
- Basic PWA manifest and service worker

## Important
This is the frontend prototype only. The next stage is a Python FastAPI backend and a secure AI provider connection. Never put API keys in `app.js` or any public frontend file.
