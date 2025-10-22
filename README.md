# 🏠 House Price Prediction Web Application

A modern web application for predicting house prices using Machine Learning, built with Flask, HTML, CSS, and JavaScript.

## Features

- **Machine Learning Model**: Linear Regression model trained on house price data
- **Modern UI**: Beautiful and responsive interface with smooth animations
- **Real-time Predictions**: Get instant price predictions
- **Model Metrics**: View R² score, RMSE, and MSE
- **User-Friendly**: Easy-to-use form with validation

## Tech Stack

- **Backend**: Flask (Python)
- **Frontend**: HTML5, CSS3, JavaScript (Vanilla)
- **Machine Learning**: Scikit-learn
- **Data Processing**: Pandas, NumPy

## Installation

1. **Install Python Dependencies**
```bash
pip install -r requirements.txt
```

2. **Train the Model** (First time only)
```bash
python train_model.py
```

This will:
- Load and preprocess the data from `housePrice.csv`
- Train the Linear Regression model
- Save the trained model as `house_price_model.pkl`

3. **Run the Flask Application**
```bash
python app.py
```

The application will be available at `http://localhost:5000`

## Usage

1. Open your browser and go to `http://localhost:5000`
2. Fill in the house details:
   - Area (in square meters)
   - Number of rooms
   - Address/Location
   - Check amenities: Parking, Warehouse, Elevator
3. Click "Predict Price"
4. View the predicted price and model metrics

## Project Structure

```
house prediction web/
│
├── app.py                    # Flask application
├── train_model.py           # Model training script
├── housePrice.csv           # Dataset
├── house_price_model.pkl    # Trained model (generated)
├── requirements.txt         # Python dependencies
│
├── templates/
│   └── index.html          # Main HTML template
│
├── static/
│   ├── style.css           # CSS styling
│   └── script.js           # JavaScript functionality
│
└── README.md               # This file
```

## Model Information

The application uses a Linear Regression model with:
- Data preprocessing (missing value handling, outlier removal)
- Label encoding for categorical variables
- Feature scaling using StandardScaler
- Correlation-based feature selection

## API Endpoints

### GET `/`
Returns the main web interface

### POST `/predict`
Predicts house price based on input features

**Request Body:**
```json
{
  "area": 100,
  "room": 3,
  "address": "Shahran",
  "parking": "True",
  "warehouse": "True",
  "elevator": "True"
}
```

**Response:**
```json
{
  "success": true,
  "predicted_price_usd": 50000.00,
  "predicted_price_local": 1500000000.00,
  "model_metrics": {
    "rmse": 1234.56,
    "mse": 1523456.78,
    "r2_score": 0.8543
  }
}
```

### GET `/model-info`
Returns model information including available features and addresses

## Notes

- The model is automatically trained on first run if not found
- Price predictions are in USD and local currency (Rials)
- The application uses StandardScaler for feature normalization

## License

MIT License

## Author

Created with ❤️ using Flask and Scikit-learn

