from flask import Flask, render_template, request, jsonify
import numpy as np
import pandas as pd
import joblib
from catboost import CatBoostRegressor

app = Flask(__name__)

# ===== Load Models on Startup =====
print("🔄 Loading models...")

# Load models
cb_model = CatBoostRegressor()
cb_model.load_model('models/catboost_model.cbm')
rf_model = joblib.load('models/random_forest_model.pkl')
mlp_model = joblib.load('models/neural_network_model.pkl')

# Load preprocessing tools
scaler = joblib.load('models/scaler.pkl')
label_encoders = joblib.load('models/label_encoders.pkl')
feature_info = joblib.load('models/feature_info.pkl')
ensemble_weights = joblib.load('models/ensemble_weights.pkl')

print("✅ All models loaded successfully!")

# Extract info
categorical_cols = feature_info['categorical_cols']
numerical_cols = feature_info['numerical_cols']


def preprocess_input(data):
    """Preprocess user input to match training format"""
    
    # Create DataFrame
    df = pd.DataFrame([data])
    
    # Label encode categorical features
    for col in categorical_cols:
        if col in df.columns and col in label_encoders:
            le = label_encoders[col]
            try:
                df[col] = le.transform(df[col])
            except ValueError:
                # Handle unseen category - use most frequent
                df[col] = le.transform([le.classes_[0]])[0]
    
    # Ensure correct column order
    df = df[feature_info['feature_names']]
    
    return df


@app.route('/')
def home():
    """Render home page"""
    return render_template('index.html')


@app.route('/predict', methods=['POST'])
def predict():
    """Handle prediction request"""
    
    try:
        # Get form data
        data = {
            'age': int(request.form['age']),
            'gender': request.form['gender'],
            'course': request.form['course'],
            'study_hours': float(request.form['study_hours']),
            'class_attendance': float(request.form['class_attendance']),
            'internet_access': request.form['internet_access'],
            'sleep_hours': float(request.form['sleep_hours']),
            'sleep_quality': request.form['sleep_quality'],
            'study_method': request.form['study_method'],
            'facility_rating': request.form['facility_rating'],
            'exam_difficulty': request.form['exam_difficulty']
        }
        
        # Preprocess
        X_input = preprocess_input(data)
        
        # Get predictions from each model
        cb_pred = cb_model.predict(X_input)[0]
        rf_pred = rf_model.predict(X_input)[0]
        
        # Scale for neural network
        X_scaled = scaler.transform(X_input)
        mlp_pred = mlp_model.predict(X_scaled)[0]
        
        # Ensemble prediction
        final_pred = (
            ensemble_weights['rf_weight'] * rf_pred +
            ensemble_weights['cb_weight'] * cb_pred +
            ensemble_weights['mlp_weight'] * mlp_pred
        )
        
        # Clip to valid range
        final_pred = np.clip(final_pred, 0, 100)
        
        # Get feature importances (from Random Forest)
        importances = dict(zip(
            feature_info['feature_names'],
            rf_model.feature_importances_
        ))
        top_features = sorted(importances.items(), key=lambda x: x[1], reverse=True)[:5]
        
        result = {
            'predicted_score': round(final_pred, 2),
            'catboost_score': round(cb_pred, 2),
            'random_forest_score': round(rf_pred, 2),
            'neural_network_score': round(mlp_pred, 2),
            'top_features': top_features,
            'student_data': data
        }
        
        return render_template('result.html', result=result)
        
    except Exception as e:
        return render_template('index.html', error=str(e))


@app.route('/api/predict', methods=['POST'])
def api_predict():
    """API endpoint for predictions (JSON)"""
    
    try:
        data = request.get_json()
        
        # Preprocess
        X_input = preprocess_input(data)
        
        # Predictions
        cb_pred = cb_model.predict(X_input)[0]
        rf_pred = rf_model.predict(X_input)[0]
        X_scaled = scaler.transform(X_input)
        mlp_pred = mlp_model.predict(X_scaled)[0]
        
        final_pred = (
            ensemble_weights['rf_weight'] * rf_pred +
            ensemble_weights['cb_weight'] * cb_pred +
            ensemble_weights['mlp_weight'] * mlp_pred
        )
        
        final_pred = np.clip(final_pred, 0, 100)
        
        return jsonify({
            'success': True,
            'predicted_score': round(final_pred, 2),
            'individual_predictions': {
                'catboost': round(cb_pred, 2),
                'random_forest': round(rf_pred, 2),
                'neural_network': round(mlp_pred, 2)
            }
        })
        
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 400


if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)