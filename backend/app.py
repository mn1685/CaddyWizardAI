"""
CaddyWizardAI - Main Flask Application
"""
from flask import Flask, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

@app.route('/')
def home():
    """Health check endpoint"""
    return jsonify({
        'status': 'ok',
        'message': 'CaddyWizardAI API is running',
        'version': '0.1.0'
    })

@app.route('/api/location', methods=['POST'])
def get_location():
    """
    Get location-based shot recommendations
    Expected input: { "lat": float, "lng": float, "target_lat": float, "target_lng": float }
    """
    # TODO: Implement location-based recommendations
    return jsonify({
        'status': 'not_implemented',
        'message': 'Location endpoint coming soon'
    })

@app.route('/api/shot-advice', methods=['POST'])
def get_shot_advice():
    """
    Get shot advice based on situation
    Expected input: { "distance": int, "lie": str, "wind_speed": int, "wind_direction": str }
    """
    # TODO: Implement shot advice logic using strokes gained data
    return jsonify({
        'status': 'not_implemented',
        'message': 'Shot advice endpoint coming soon'
    })

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)
