from flask import Flask, render_template, request, jsonify
import numpy as np
import pandas as pd
import pickle
import os

app = Flask(__name__)

# Load the trained model
def load_model():
    if not os.path.exists('house_price_model.pkl'):
        print("Model not found. Training model...")
        from train_model import train_and_save_model
        train_and_save_model()
    
    with open('house_price_model.pkl', 'rb') as f:
        model_data = pickle.load(f)
    return model_data

model_data = load_model()

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/predict', methods=['POST'])
def predict():
    try:
        # Get data from request
        data = request.get_json()
        
        # Extract features
        area = float(data.get('area', 0))
        room = int(data.get('room', 0))
        parking = data.get('parking', 'False')
        warehouse = data.get('warehouse', 'False')
        elevator = data.get('elevator', 'False')
        address = data.get('address', '')
        
        # Convert boolean strings to actual booleans
        parking_bool = parking == 'True' or parking == True
        warehouse_bool = warehouse == 'True' or warehouse == True
        elevator_bool = elevator == 'True' or elevator == True
        
        # Create input dataframe
        input_data = pd.DataFrame({
            'Area': [area],
            'Room': [room],
            'Parking': [parking_bool],
            'Warehouse': [warehouse_bool],
            'Elevator': [elevator_bool],
            'Address': [address],
            'Price': [0]  # Placeholder, will be removed
        })
        
        # Encode Address if it exists in encoder_dict
        if 'Address' in model_data['encoder_dict']:
            address_mapping = model_data['encoder_dict']['Address']
            if address in address_mapping:
                input_data['Address'] = address_mapping[address]
            else:
                # If address not in training data, use most common address
                input_data['Address'] = 0
        
        # Convert boolean columns to int
        for col in ['Parking', 'Warehouse', 'Elevator']:
            if col in input_data.columns:
                input_data[col] = input_data[col].astype(int)
        
        # Remove Price column if exists
        if 'Price' in input_data.columns:
            input_data = input_data.drop('Price', axis=1)
        
        # Remove highly correlated columns
        input_data = input_data.drop(columns=model_data['corr_col'], axis=1, errors='ignore')
        
        # Ensure columns match training data
        for col in model_data['feature_names']:
            if col not in input_data.columns:
                input_data[col] = 0
        
        # Reorder columns to match training data
        input_data = input_data[model_data['feature_names']]
        
        # Scale input
        input_scaled = model_data['scaler_x'].transform(input_data)
        
        # Make prediction
        prediction_scaled = model_data['model'].predict(input_scaled)
        
        # Inverse transform prediction
        prediction = model_data['scaler_y'].inverse_transform(prediction_scaled)
        
        predicted_price = float(prediction[0][0])
        
        return jsonify({
            'success': True,
            'predicted_price_usd': round(predicted_price, 2),
            'predicted_price_local': round(predicted_price * 30000, 2),  # Approximate conversion
            'model_metrics': model_data['metrics']
        })
    
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 400

@app.route('/model-info', methods=['GET'])
def model_info():
    return jsonify({
        'features': model_data['feature_names'],
        'metrics': model_data['metrics'],
        'addresses': list(model_data['encoder_dict'].get('Address', {}).keys()) if 'Address' in model_data['encoder_dict'] else []
    })

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)

