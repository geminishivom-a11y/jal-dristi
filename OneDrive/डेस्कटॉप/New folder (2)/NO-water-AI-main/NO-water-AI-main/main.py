
from flask import Flask, jsonify, request, render_template_string
from flask_cors import CORS
import random
import os
import glob
import re
import google.generativeai as genai
from dotenv import load_dotenv
import json
import sys
import os
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

# Import water optimization model
try:
    from simple_water_model import SimpleWaterModel
    water_model = SimpleWaterModel()
    print("Water optimization model loaded successfully")
except Exception as e:
    print(f"Failed to load water model: {e}")
    water_model = None

# Load environment variables
load_dotenv()

# Configure Gemini API
api_key = os.getenv("GEMINI_API_KEY")
print(f"API Key from environment: {api_key}")
if api_key:
    genai.configure(api_key=api_key)
    gemini_model = genai.GenerativeModel('gemini-flash-latest')
else:
    gemini_model = None

# Persist loader uses pickle only. joblib imports have hung in some
# environments (Python 3.14) so we avoid the extra dependency.
import pickle as _pickle
_PERSIST_LOADER = lambda p: _pickle.load(open(p, 'rb'))

app = Flask(__name__)
# Allow CORS from any origin for development convenience
CORS(app, resources={r"/*": {"origins": "*"}})

# Model holder (attempt to find and load a .pkl model in the repo)
MODEL = None
MODEL_PATH = None
try:
    # find first .pkl under repo
    candidates = glob.glob(os.path.join(os.getcwd(), '**', '*.pkl'), recursive=True)
    if candidates:
        MODEL_PATH = candidates[0]
        try:
            MODEL = _PERSIST_LOADER(MODEL_PATH)
        except Exception:
            MODEL = None
except Exception:
    MODEL = None

def _pick_number(s):
    """Extract first number from a string, or return None."""
    if s is None:
        return None
    if isinstance(s, (int, float)):
        return s
    m = re.search(r"[-+]?[0-9]*\.?[0-9]+", str(s))
    return float(m.group(0)) if m else None

def MODEL_predict(features):
    """Call the loaded model's predict if available, else raise."""
    if MODEL is None:
        raise RuntimeError("No model loaded")
    try:
        # Try sklearn-like API
        res = MODEL.predict([features])
        # return scalar if array-like
        if hasattr(res, '__len__'):
            return res[0]
        return res
    except Exception as e:
        # Surface a clear error for the caller
        raise RuntimeError(f"Model predict failed: {e}")

# Dashboard endpoint for React integration
@app.route("/api/dashboard")
def dashboard():
    # Example ML/analytics data
    base = {
        "vuln_score": "2/10 (Shimla)",
        "aqi": 42,
        "cooling": 3.7,
        "ml_model_loaded": MODEL is not None,
        "gemini_api_ready": gemini_model is not None,
        "task_transfer_available": True
    }
    
    # Attach model prediction when available
    try:
        fake = generate_fake_realtime_data()
        ambient = round(random.uniform(10, 45), 2)
        humidity = round(random.uniform(30, 85), 2)
        # Model expects [temp, humidity]
        features = [ambient, humidity]
        if MODEL is not None:
            try:
                pred = MODEL_predict(features)
                base['model_prediction'] = float(pred) if pred is not None else None
                # Calculate water conservation score based on model prediction
                base['water_conservation_score'] = min(10.0, max(0.0, float(pred))) if pred is not None else 5.0
            except Exception as e:
                base['model_prediction_error'] = str(e)
                base['model_prediction'] = None
                base['water_conservation_score'] = 5.0  # Default score
        else:
            base['model_prediction'] = None
            base['water_conservation_score'] = 5.0  # Default score
    except Exception as e:
        base['model_prediction_error'] = str(e)
        base['water_conservation_score'] = 5.0

    return jsonify(base)


@app.route('/api/heat-recovery')
def heat_recovery():
    # Fake recovery data
    return jsonify({
        "efficiency": round(random.uniform(0.35, 0.6), 2),
        "output_kw": round(random.uniform(2.5, 6.0), 2),
        "homes_supplied": random.randint(1000, 5000)
    })


# Home route for root URL (friendly web page)
@app.route("/")
def home():
    return render_template_string("""
    <!DOCTYPE html>
    <html>
    <head>
        <title>Jal-Drishti</title>
        <style>
            body { font-family: Arial, sans-serif; background: #f4f7fb; text-align: center; padding: 60px; }
            .card { background: white; padding: 40px; border-radius: 12px; max-width: 600px; margin: auto; box-shadow: 0 10px 30px rgba(0,0,0,0.1); }
            h1 { color: #1f4cff; }
            .btn { padding: 10px 16px; border-radius: 8px; border: none; background: #1f4cff; color: #fff; cursor: pointer; }
            pre { text-align: left; background: #0b1020; color: #e6e6e6; padding: 12px; border-radius: 8px; }
        </style>
    </head>
    <body>
        <div class="card">
            <h1>💧 Jal-Drishti</h1>
            <p>AI for Water Sustainability</p>
            <button class="btn" onclick="load()">Check Backend Status</button>
            <pre id="out">Click the button to fetch API status…</pre>
        </div>
        <script>
            async function load() {
                const r = await fetch('/api/status');
                const j = await r.json();
                document.getElementById('out').innerText = JSON.stringify(j, null, 2);
            }
        </script>
    </body>
    </html>
    """)

# API status endpoint for homepage
@app.route("/api/status")
def status():
    return jsonify({"status":"Jal-Drishti Backend is Active","version":"1.0.0 Premium"})

# Chip thermal diagnostic endpoint for Page 2
@app.route('/api/chip-thermal')
def chip_thermal():
    temp = round(random.uniform(62.5, 79.8), 2)
    status = "Warning" if temp > 75 else "Optimal"
    
    # Gemini Analysis for Officer
    if gemini_model is not None:
        try:
            prompt = f"Microchip temperature is {temp}°C. Give a high-level thermal safety report for an IT Officer, with specific recommendations for water-conserving cooling methods. Temperature status: {status}."
            response = gemini_model.generate_content(prompt)
            analysis = response.text
        except Exception as e:
            analysis = f"Gemini API error: {str(e)}"
    else:
        analysis = "Gemini API not configured. Please set GEMINI_API_KEY environment variable."
    
    return {
        "temperature": temp,
        "fan_speed": "4500 RPM",
        "gemini_report": analysis,
        "status": status
    }

def generate_fake_realtime_data():
    return {
        "chip_temp": round(random.uniform(55.0, 78.0), 2),
        "server_load": random.randint(40, 98),
        "heat_recovered": round(random.uniform(10.5, 25.2), 1),
        "solar_gain": "15% Increase (via Hybrid Panel Research)"
    }

@app.route('/api/fake-data', methods=['GET'])
def fake_data():
    return jsonify(generate_fake_realtime_data())

@app.route('/api/weather', methods=['GET'])
def weather():
    # Placeholder: Integrate real weather API here
    return jsonify({"ambient_temp": random.uniform(10, 40), "location": "Delhi"})

@app.route('/api/gemini-analysis', methods=['POST'])
def gemini_analysis():
    data = request.json
    chip_temp = data.get('chip_temp')
    server_load = data.get('server_load')
    
    if gemini_model is not None:
        try:
            prompt = f"Analyze this thermal data: Chip temperature is {chip_temp}°C and server load is {server_load}%. Provide recommendations for optimizing cooling and preventing overheating, especially considering water conservation techniques for data centers."
            response = gemini_model.generate_content(prompt)
            analysis = response.text
        except Exception as e:
            analysis = f"Error calling Gemini API: {str(e)}"
    else:
        analysis = "Gemini API not configured. Please set GEMINI_API_KEY environment variable."
    
    return jsonify({"analysis": analysis})

@app.route('/api/global-state', methods=['GET'])
def global_state():
    # Placeholder: Sync state across pages
    return jsonify({"status": "synced"})


# New endpoint for React Page 1 compatibility
@app.route('/get-data', methods=['GET'])
def get_data():
    fake = generate_fake_realtime_data()
    weather = random.uniform(10, 45)
    return jsonify({
        "server_load": fake["server_load"],
        "temp": weather,
        "chip_temp": fake["chip_temp"],
        "heat_recovered": fake["heat_recovered"],
        "solar_gain": fake["solar_gain"]
    })


# Data center locations with their characteristics
DATA_CENTER_LOCATIONS = [
    {"id": "DC_DEL_01", "name": "Delhi", "lat": 28.61, "lon": 77.23, "water_stress": 8, "avg_temp": 28.5, "capacity": 1000, "current_load": 850},
    {"id": "DC_MUM_01", "name": "Mumbai", "lat": 19.07, "lon": 72.88, "water_stress": 5, "avg_temp": 26.2, "capacity": 1200, "current_load": 700},
    {"id": "DC_BAN_01", "name": "Bangalore", "lat": 12.97, "lon": 77.59, "water_stress": 6, "avg_temp": 23.0, "capacity": 900, "current_load": 500},
    {"id": "DC_SHI_01", "name": "Shimla", "lat": 31.10, "lon": 77.17, "water_stress": 2, "avg_temp": 15.0, "capacity": 600, "current_load": 120},
    {"id": "DC_CHN_01", "name": "Chennai", "lat": 13.08, "lon": 80.27, "water_stress": 7, "avg_temp": 29.5, "capacity": 1100, "current_load": 900},
]

@app.route('/api/task-transfer', methods=['POST'])
def task_transfer():
    """Intelligently transfer tasks between data centers based on ML model predictions
    considering water stress, temperature, capacity, and other factors.
    """
    try:
        payload = request.get_json(silent=True) or {}
        source_dc_id = payload.get('source_dc_id', None)
        task_size = payload.get('task_size', 100)  # Size of task to transfer
        
        # Get predictions for all locations using ML model
        recommendations = []
        for location in DATA_CENTER_LOCATIONS:
            # Prepare features for ML model: [water_stress, avg_temp, current_load/capacity_ratio]
            load_ratio = location['current_load'] / location['capacity']
            features = [location['water_stress'], location['avg_temp'], load_ratio]
            
            try:
                if MODEL is not None:
                    prediction = MODEL_predict(features)
                    score = float(prediction)
                else:
                    # Fallback scoring if no ML model
                    score = (10 - location['water_stress']) * 0.4 + (35 - location['avg_temp']) * 0.2 + (1 - load_ratio) * 0.4
            except:
                # Default scoring if model fails
                score = (10 - location['water_stress']) * 0.4 + (35 - location['avg_temp']) * 0.2 + (1 - load_ratio) * 0.4
            
            recommendations.append({
                "id": location['id'],
                "name": location['name'],
                "score": score,
                "water_stress": location['water_stress'],
                "avg_temp": location['avg_temp'],
                "available_capacity": location['capacity'] - location['current_load'],
                "load_percentage": round((location['current_load'] / location['capacity']) * 100, 2)
            })
        
        # Sort by score (higher is better)
        recommendations.sort(key=lambda x: x['score'], reverse=True)
        
        # Find suitable destination
        destination = None
        for rec in recommendations:
            if rec['available_capacity'] >= task_size:
                destination = rec
                break
        
        # Generate AI explanation using Gemini
        if gemini_model is not None:
            try:
                prompt = f"Based on the following data center scores, explain why the highest-scoring location is optimal for task transfer. Scores: {recommendations[:3]}. The goal is to conserve water while maintaining efficiency."
                gemini_response = gemini_model.generate_content(prompt)
                explanation = gemini_response.text
            except Exception as e:
                explanation = f"Gemini explanation unavailable: {str(e)}"
        else:
            explanation = "Gemini API not configured for explanation."
        
        result = {
            "source_dc_id": source_dc_id,
            "recommended_destination": destination,
            "recommendations": recommendations,
            "explanation": explanation,
            "task_transferred": destination is not None
        }
        
        return jsonify(result)
        
    except Exception as e:
        return jsonify({"error": str(e)}), 500


@app.route('/api/water-optimization', methods=['POST'])
def water_optimization():
    """Water optimization endpoint: analyzes water conservation metrics and provides recommendations"""
    try:
        payload = request.get_json(silent=True) or {}
        
        # Default features if not provided
        features = payload.get('features', [
            round(random.uniform(20, 35), 1),    # temperature
            round(random.uniform(40, 60), 1),    # humidity
            round(random.uniform(2, 8), 1),      # water_stress
            round(random.uniform(50, 90), 1),    # server_load
            round(random.uniform(60, 80), 1),    # chip_temp
            round(random.uniform(0.7, 0.95), 2), # cooling_efficiency
            round(random.uniform(1, 4), 1),      # water_cost
            round(random.uniform(0.4, 0.9), 2)   # renewable_energy
        ])
        
        if water_model is not None:
            # Get water conservation score
            score = water_model.predict_water_score(features)
            
            # Get recommendations
            recommendations = water_model.get_recommendations(features)
            
            # Simulate chip cooling
            chip_temp = features[4]
            server_load = features[3]
            cooling_simulation = water_model.simulate_chip_cooling(chip_temp, server_load)
            
            # Simulate domestic heat utilization
            waste_heat = round(random.uniform(1200, 1800), 1)
            heat_utilization = water_model.domestic_heat_utilization(waste_heat)
            
            return jsonify({
                "water_score": round(score, 2),
                "recommendations": recommendations,
                "cooling_simulation": cooling_simulation,
                "heat_utilization": heat_utilization,
                "features_used": {
                    "temperature": features[0],
                    "humidity": features[1],
                    "water_stress": features[2],
                    "server_load": features[3],
                    "chip_temp": features[4],
                    "cooling_efficiency": features[5],
                    "water_cost": features[6],
                    "renewable_energy": features[7]
                }
            })
        else:
            return jsonify({"error": "Water optimization model not available"}), 500
            
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/api/predict', methods=['POST'])
def predict():
    """Predict endpoint: accepts JSON with optional `features` list.
    If no features provided, will assemble a simple feature vector from fake data.
    Returns JSON with `prediction` or an error message.
    """
    payload = request.get_json(silent=True) or {}
    features = payload.get('features')
    if features is None:
        fake = generate_fake_realtime_data()
        ambient = round(random.uniform(10, 45), 2)
        humidity = round(random.uniform(30, 85), 2)
        features = [ambient, humidity]

    try:
        if MODEL is None:
            return jsonify({"prediction": None, "warning": "No model loaded on server.", "model_path": MODEL_PATH}), 200
        result = MODEL_predict(features)
        return jsonify({"prediction": result, "model_path": MODEL_PATH})
    except Exception as e:
        return jsonify({"error": str(e)}), 500

if __name__ == '__main__':
    # if TLS certificate pair exists, run with HTTPS
    cert = "cert.pem"
    key = "key.pem"
    if os.path.exists(cert) and os.path.exists(key):
        print("Launching HTTPS server at https://localhost:8000")
        app.run(host='0.0.0.0', port=8000, ssl_context=(cert, key))
    else:
        print("Launching HTTP server at http://localhost:8000 (no cert found)")
        app.run(host='0.0.0.0', port=8000)
