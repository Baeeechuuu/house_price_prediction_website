# 📐 Application Architecture

## System Overview

```
┌─────────────────────────────────────────────────────────────┐
│                     User Browser                            │
│  ┌─────────────────────────────────────────────────────┐   │
│  │              index.html (UI)                        │   │
│  │  - Input Form                                       │   │
│  │  - Results Display                                  │   │
│  │  - Model Metrics                                    │   │
│  └─────────────────────────────────────────────────────┘   │
│              ↕ (HTTP Requests)                              │
│  ┌─────────────────────────────────────────────────────┐   │
│  │           script.js (Client Logic)                  │   │
│  │  - Form Validation                                  │   │
│  │  - API Calls                                        │   │
│  │  - UI Updates                                       │   │
│  └─────────────────────────────────────────────────────┘   │
│              ↕                                              │
│  ┌─────────────────────────────────────────────────────┐   │
│  │           style.css (Styling)                       │   │
│  │  - Modern UI Design                                 │   │
│  │  - Responsive Layout                                │   │
│  │  - Animations                                       │   │
│  └─────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
                          ↕
                   (Flask Routes)
                          ↕
┌─────────────────────────────────────────────────────────────┐
│                   Flask Backend (app.py)                    │
│  ┌─────────────────────────────────────────────────────┐   │
│  │  Routes:                                            │   │
│  │  - GET  /           → Render HTML                  │   │
│  │  - POST /predict    → Make Predictions             │   │
│  │  - GET  /model-info → Return Model Info            │   │
│  └─────────────────────────────────────────────────────┘   │
│              ↕                                              │
│  ┌─────────────────────────────────────────────────────┐   │
│  │         Prediction Pipeline                         │   │
│  │  1. Receive input data                              │   │
│  │  2. Preprocess features                             │   │
│  │  3. Scale features                                  │   │
│  │  4. Make prediction                                 │   │
│  │  5. Inverse transform                               │   │
│  │  6. Return result                                   │   │
│  └─────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
                          ↕
                   (Load/Save)
                          ↕
┌─────────────────────────────────────────────────────────────┐
│              Machine Learning Model                         │
│  ┌─────────────────────────────────────────────────────┐   │
│  │     house_price_model.pkl                           │   │
│  │  - Trained Linear Regression Model                  │   │
│  │  - StandardScaler (X and Y)                         │   │
│  │  - Feature Names                                    │   │
│  │  - Encoder Dictionary                               │   │
│  │  - Model Metrics                                    │   │
│  └─────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
                          ↑
                    (Training)
                          ↑
┌─────────────────────────────────────────────────────────────┐
│           Model Training (train_model.py)                   │
│  ┌─────────────────────────────────────────────────────┐   │
│  │  Process:                                           │   │
│  │  1. Load CSV data                                   │   │
│  │  2. Handle missing values                           │   │
│  │  3. Remove outliers (IQR method)                    │   │
│  │  4. Encode categorical features                     │   │
│  │  5. Remove highly correlated features               │   │
│  │  6. Scale features                                  │   │
│  │  7. Train Linear Regression                         │   │
│  │  8. Evaluate model                                  │   │
│  │  9. Save model to pickle file                       │   │
│  └─────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
                          ↑
                    (Read Data)
                          ↑
┌─────────────────────────────────────────────────────────────┐
│                  housePrice.csv                             │
│  - Raw house price data                                     │
│  - Features: Area, Room, Parking, Warehouse,                │
│              Elevator, Address, Price                       │
└─────────────────────────────────────────────────────────────┘
```

## Data Flow

### 1. Initial Setup (First Run)
```
User runs app.py
    ↓
No model found?
    ↓
Train model from housePrice.csv
    ↓
Save model to pickle file
    ↓
Start Flask server
```

### 2. User Makes Prediction
```
User fills form
    ↓
JavaScript validates input
    ↓
POST request to /predict
    ↓
Flask receives data
    ↓
Preprocess input
    ↓
Load model from pickle
    ↓
Scale features
    ↓
Make prediction
    ↓
Inverse transform
    ↓
Return JSON response
    ↓
JavaScript updates UI
    ↓
Display results to user
```

## Technology Stack

### Frontend
- **HTML5**: Structure and semantic markup
- **CSS3**: Modern styling with animations
- **JavaScript (ES6+)**: Client-side logic and AJAX

### Backend
- **Flask**: Python web framework
- **Python 3.x**: Core language

### Machine Learning
- **Scikit-learn**: ML algorithms and preprocessing
- **Pandas**: Data manipulation
- **NumPy**: Numerical computations

### Data Storage
- **CSV**: Raw data storage
- **Pickle**: Model serialization

## Key Features

1. **Automatic Model Training**: Model is trained automatically if not found
2. **Real-time Predictions**: Instant predictions via AJAX
3. **Responsive Design**: Works on desktop and mobile
4. **Model Metrics**: Displays R², RMSE, and MSE
5. **Error Handling**: Graceful error messages
6. **Input Validation**: Client and server-side validation

## Security Considerations

- Input validation on both client and server
- CORS handling for API requests
- Error messages don't expose system details
- Model file integrity checks

## Performance

- Lightweight single-page application
- Efficient model loading (loaded once on startup)
- Fast prediction (< 100ms typical)
- Minimal dependencies

