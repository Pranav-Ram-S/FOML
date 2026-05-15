from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
import json
import numpy as np

app = Flask(__name__)
CORS(app)

# Load models and metrics
models = {}
metrics = {}
try:
    models['random_forest'] = joblib.load('models/random_forest_model.pkl')
    with open('models/metrics.json', 'r') as f:
        metrics = json.load(f)
except Exception as e:
    print("Warning: Models or metrics not found. Please train models first.", e)

def calculate_confidence(model_name, predicted_score):
    # For RF, ideally we'd compute std over trees, but for speed, let's use a simpler heuristic or RMSE
    margin = metrics.get('random_forest', {}).get('rmse', 3.64)
    return max(0, predicted_score - margin), min(100, predicted_score + margin)

def determine_result(score):
    if score >= 50:
        return "pass"
    elif 40 <= score < 50:
        return "at_risk"
    else:
        return "fail"

@app.route('/api/predict', methods=['POST'])
def predict():
    data = request.json
    attendance = data.get('attendance_pct', 0)
    
    if attendance < 75:
        return jsonify({
            "auto_fail": True,
            "attendance_pct": attendance,
            "message": "Student has been automatically failed due to attendance below 75%."
        })
        
    model_name = data.get('model', 'random_forest')
    if model_name not in models:
        model_name = 'random_forest'
        
    features = [
        data.get('internal_1', 0),
        data.get('internal_2', 0),
        data.get('internal_3', 0),
        data.get('assignment_marks', 0)
    ]
    
    predicted = float(models[model_name].predict([features])[0])
    lower, upper = calculate_confidence(model_name, predicted)
    
    return jsonify({
        "auto_fail": False,
        "predicted_score": round(predicted, 1),
        "confidence_lower": round(lower, 1),
        "confidence_upper": round(upper, 1),
        "result": determine_result(predicted),
        "model_used": model_name
    })

@app.route('/api/metrics', methods=['GET'])
def get_metrics():
    return jsonify(metrics)

@app.route('/api/trend', methods=['GET'])
def get_trend():
    internal_1 = float(request.args.get('internal_1', 0))
    internal_2 = float(request.args.get('internal_2', 0))
    internal_3 = float(request.args.get('internal_3', 0))
    assignment = float(request.args.get('assignment_marks', 0))
    model_name = request.args.get('model', 'random_forest')
    
    if model_name not in models:
        model_name = 'random_forest'
        
    features = [internal_1, internal_2, internal_3, assignment]
    predicted = float(models[model_name].predict([features])[0])
    
    trend = [
        {"label": "Internal 1", "score": round(internal_1 / 50 * 100, 1)},
        {"label": "Internal 2", "score": round(internal_2 / 50 * 100, 1)},
        {"label": "Internal 3", "score": round(internal_3 / 50 * 100, 1)},
        {"label": "Predicted Final", "score": round(predicted, 1)}
    ]
    return jsonify({"trend": trend})

@app.route('/api/whatif', methods=['POST'])
def whatif():
    data = request.json
    model_name = data.get('model', 'random_forest')
    if model_name not in models:
        model_name = 'random_forest'
        
    base_features = [
        data.get('internal_1', 0),
        data.get('internal_2', 0),
        data.get('internal_3', 0),
        data.get('assignment_marks', 0)
    ]
    
    whatif_data = data.get('whatif', {})
    whatif_features = [
        whatif_data.get('internal_1', base_features[0]),
        whatif_data.get('internal_2', base_features[1]),
        whatif_data.get('internal_3', base_features[2]),
        whatif_data.get('assignment_marks', base_features[3])
    ]
    
    baseline = float(models[model_name].predict([base_features])[0])
    whatif_score = float(models[model_name].predict([whatif_features])[0])
    
    delta = whatif_score - baseline
    delta_str = f"+{delta:.1f}" if delta > 0 else f"{delta:.1f}"
    
    return jsonify({
        "baseline": round(baseline, 1),
        "whatif_score": round(whatif_score, 1),
        "delta": delta_str,
        "result": determine_result(whatif_score)
    })

if __name__ == '__main__':
    app.run(port=5000)
