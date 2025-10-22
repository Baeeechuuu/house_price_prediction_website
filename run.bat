@echo off
echo ====================================
echo House Price Prediction Web App
echo ====================================
echo.

REM Check if model exists
if not exist house_price_model.pkl (
    echo Model not found. Training model...
    echo.
    python train_model.py
    echo.
    echo Model training completed!
    echo.
)

echo Starting Flask application...
echo.
echo The application will be available at:
echo http://localhost:5000
echo.
echo Press Ctrl+C to stop the server
echo.

python app.py

