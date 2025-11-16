# CaddyWizardAI Backend

Flask-based API for golf shot recommendations using strokes gained data.

## Setup

1. Create a virtual environment:
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

2. Install dependencies:
```bash
pip install -r requirements.txt
```

3. Run the development server:
```bash
python app.py
```

The API will be available at `http://localhost:5000`

## API Endpoints

### `GET /`
Health check endpoint

### `POST /api/location`
Get location-based shot recommendations
- Expected input: `{ "lat": float, "lng": float, "target_lat": float, "target_lng": float }`

### `POST /api/shot-advice`
Get shot advice based on situation
- Expected input: `{ "distance": int, "lie": str, "wind_speed": int, "wind_direction": str }`

## Project Structure

```
backend/
├── app.py              # Main Flask application
├── models.py           # Data models
├── utils.py            # Utility functions (distance calc, etc.)
└── requirements.txt    # Python dependencies
```
