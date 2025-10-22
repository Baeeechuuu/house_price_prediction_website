# 🚀 Quick Start Guide

## Getting Started in 3 Steps

### Step 1: Install Dependencies
Open PowerShell or Command Prompt in this directory and run:
```bash
pip install -r requirements.txt
```

### Step 2: Run the Application
Simply double-click `run.bat` or run:
```bash
python app.py
```

The model will be automatically trained on the first run if not found.

### Step 3: Use the Application
Open your browser and go to:
```
http://localhost:5000
```

## What You'll See

1. **Home Page**: A beautiful form to input house details
2. **Input Fields**:
   - Area (m²)
   - Number of Rooms
   - Address/Location
   - Amenities (Parking, Warehouse, Elevator)
3. **Results**: Predicted price in USD and local currency
4. **Model Metrics**: R² score, RMSE, and MSE

## Troubleshooting

### Issue: "Module not found" error
**Solution**: Make sure you've installed all dependencies:
```bash
pip install -r requirements.txt
```

### Issue: Port 5000 already in use
**Solution**: Stop any other applications using port 5000, or edit `app.py` and change the port:
```python
app.run(debug=True, host='0.0.0.0', port=5001)  # Change 5000 to 5001
```

### Issue: Model training fails
**Solution**: Make sure `housePrice.csv` exists in the same directory

## Features

✅ Modern and responsive UI  
✅ Real-time predictions  
✅ Model performance metrics  
✅ Easy to use interface  
✅ Automatic model training  

## Need Help?

Check the full README.md for detailed information about the project structure, API endpoints, and more.

Enjoy predicting house prices! 🏠

