# CaddyWizardAI Frontend

Simple web interface for the CaddyWizardAI golf caddie assistant.

## Running the Frontend

### Option 1: Simple HTTP Server (Python)
```bash
cd frontend
python -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

### Option 2: Any local web server
You can use any local web server to serve the files, such as:
- `npx serve`
- VS Code Live Server extension
- nginx

## Features

- GPS location detection
- Shot information input form
- Distance to target calculator
- Wind condition inputs
- API connection status

## Configuration

The API base URL is configured in `app.js`:
```javascript
const API_BASE_URL = 'http://localhost:5000';
```

Update this if your backend runs on a different port or host.
