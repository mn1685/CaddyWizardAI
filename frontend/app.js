// CaddyWizardAI Frontend JavaScript

const API_BASE_URL = 'http://localhost:5000';

// Check API status on page load
document.addEventListener('DOMContentLoaded', () => {
    checkAPIStatus();
    setupEventListeners();
});

function setupEventListeners() {
    // Get location button
    document.getElementById('get-location').addEventListener('click', getLocation);

    // Shot form submission
    document.getElementById('shot-form').addEventListener('submit', (e) => {
        e.preventDefault();
        getShotAdvice();
    });
}

async function checkAPIStatus() {
    const statusDiv = document.getElementById('api-status');

    try {
        const response = await fetch(`${API_BASE_URL}/`);
        const data = await response.json();

        if (data.status === 'ok') {
            statusDiv.innerHTML = `
                <p class="status-ok">✓ API Connected</p>
                <p>Version: ${data.version}</p>
                <p>${data.message}</p>
            `;
        }
    } catch (error) {
        statusDiv.innerHTML = `
            <p class="status-error">✗ API Not Connected</p>
            <p>Make sure the backend server is running on port 5000</p>
            <p>Run: <code>cd backend && python app.py</code></p>
        `;
    }
}

function getLocation() {
    const locationDiv = document.getElementById('location-display');

    if (!navigator.geolocation) {
        locationDiv.innerHTML = '<p class="status-error">Geolocation is not supported by your browser</p>';
        return;
    }

    locationDiv.innerHTML = '<p>Getting your location...</p>';

    navigator.geolocation.getCurrentPosition(
        (position) => {
            const lat = position.coords.latitude;
            const lng = position.coords.longitude;
            const accuracy = position.coords.accuracy;

            locationDiv.innerHTML = `
                <h3>Location Found</h3>
                <p><strong>Latitude:</strong> ${lat.toFixed(6)}</p>
                <p><strong>Longitude:</strong> ${lng.toFixed(6)}</p>
                <p><strong>Accuracy:</strong> ${accuracy.toFixed(1)} meters</p>
                <p class="status-ok">✓ GPS signal acquired</p>
            `;
        },
        (error) => {
            let errorMsg = 'Unknown error';
            switch (error.code) {
                case error.PERMISSION_DENIED:
                    errorMsg = 'Location permission denied. Please enable location services.';
                    break;
                case error.POSITION_UNAVAILABLE:
                    errorMsg = 'Location information unavailable.';
                    break;
                case error.TIMEOUT:
                    errorMsg = 'Location request timed out.';
                    break;
            }
            locationDiv.innerHTML = `<p class="status-error">Error: ${errorMsg}</p>`;
        }
    );
}

async function getShotAdvice() {
    const recommendationDiv = document.getElementById('recommendation');
    const formData = {
        distance: parseInt(document.getElementById('distance').value),
        lie: document.getElementById('lie').value,
        wind_speed: parseInt(document.getElementById('wind-speed').value),
        wind_direction: document.getElementById('wind-direction').value
    };

    recommendationDiv.innerHTML = '<p>Calculating shot recommendation...</p>';

    try {
        const response = await fetch(`${API_BASE_URL}/api/shot-advice`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(formData)
        });

        const data = await response.json();

        if (data.status === 'not_implemented') {
            recommendationDiv.innerHTML = `
                <h3>Shot Analysis</h3>
                <p><strong>Distance:</strong> ${formData.distance} yards</p>
                <p><strong>Lie:</strong> ${formData.lie}</p>
                <p><strong>Wind:</strong> ${formData.wind_speed} mph ${formData.wind_direction}</p>
                <hr style="margin: 15px 0;">
                <p><em>Shot recommendation engine coming soon!</em></p>
                <p>This feature will use PGA Tour strokes gained data to provide optimal shot advice.</p>
            `;
        } else {
            // When fully implemented, show actual recommendation
            recommendationDiv.innerHTML = `
                <h3>Recommended Shot</h3>
                <p><strong>Club:</strong> ${data.recommended_club}</p>
                <p><strong>Target Distance:</strong> ${data.target_distance} yards</p>
                <p><strong>Strategy:</strong> ${data.strategy}</p>
                <p><strong>Confidence:</strong> ${(data.confidence * 100).toFixed(1)}%</p>
                <p><strong>Expected Strokes Gained:</strong> ${data.strokes_gained_avg > 0 ? '+' : ''}${data.strokes_gained_avg}</p>
                <hr style="margin: 15px 0;">
                <p>${data.notes}</p>
            `;
        }

        recommendationDiv.classList.add('active');
    } catch (error) {
        recommendationDiv.innerHTML = `
            <p class="status-error">Error connecting to API</p>
            <p>Make sure the backend server is running</p>
        `;
    }
}
