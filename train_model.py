# -*- coding: utf-8 -*-
"""
House Price Prediction Model Training
"""

import numpy as np
import pandas as pd
import pickle
from sklearn.preprocessing import LabelEncoder, StandardScaler
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_squared_error, r2_score

def train_and_save_model():
    # Load data
    data = pd.read_csv("housePrice.csv")
    print(f"Original data shape: {data.shape}")
    
    # Move Price(USD) to the last column
    data_out = data.pop("Price(USD)")
    data["Price(USD)"] = data_out
    
    # Handle missing values
    missing_percentage = data.isna().sum() / len(data) * 100
    
    # Drop columns with more than 50% missing values
    for key, value in missing_percentage.items():
        if value > 50.0:
            data = data.drop(columns=[key], axis=1)
    
    # Fill missing values
    for column in data.columns:
        if data[column].isna().any():
            if data[column].dtype != "object":
                data[column] = data[column].fillna(data[column].median())
            else:
                data[column] = data[column].fillna(data[column].mode()[0])
    
    # Remove duplicates
    data = data.drop_duplicates()
    
    # Handle outliers
    numeric_cols = data.select_dtypes(include=['float64', 'int64']).columns.tolist()
    if 'Price(USD)' in numeric_cols:
        numeric_cols.remove('Price(USD)')
    
    def remove_outliers_iqr(data, column):
        q1 = data[column].quantile(0.25)
        q3 = data[column].quantile(0.75)
        iqr = q3 - q1
        lower_bound = q1 - 1.5 * iqr
        upper_bound = q3 + 1.5 * iqr
        return data[(data[column] >= lower_bound) & (data[column] <= upper_bound)]
    
    for column in numeric_cols:
        data = remove_outliers_iqr(data, column)
    
    print(f"Data shape after cleaning: {data.shape}")
    
    # Label encoding
    encoder_dict = {}
    for column in data.columns:
        if data[column].dtype == "object":
            encoder = LabelEncoder()
            data[column] = encoder.fit_transform(data[column])
            encoder_dict[column] = {class_name: i for i, class_name in enumerate(encoder.classes_)}
    
    # Drop 'Price' column if it exists (to avoid data leakage)
    if 'Price' in data.columns:
        data = data.drop('Price', axis=1)
        print("Dropped 'Price' column to prevent data leakage")
    
    # Split features and target
    x = data[data.columns[:-1]]
    y = data[data.columns[-1]]
    
    # Get feature names before splitting
    feature_names = x.columns.tolist()
    
    # Train-test split
    x_train, x_test, y_train, y_test = train_test_split(x, y, test_size=0.2, random_state=42)
    
    # Check for highly correlated features
    def correlation(data_df, threshold):
        corr_col = set()
        corr_matrix = data_df.corr()
        for i in range(len(corr_matrix.columns)):
            for j in range(i + 1, len(corr_matrix.columns)):
                if np.abs(corr_matrix.iloc[i, j]) > threshold:
                    corr_col.add(corr_matrix.columns[j])
        return corr_col
    
    corr_col = correlation(x_train, threshold=0.8)
    print(f"Highly correlated columns to remove: {corr_col}")
    
    x_train = x_train.drop(columns=corr_col, axis=1)
    x_test = x_test.drop(columns=corr_col, axis=1)
    
    # Update feature names
    feature_names = x_train.columns.tolist()
    
    # Reshape target
    y_train = np.reshape(y_train.values, (-1, 1))
    y_test = np.reshape(y_test.values, (-1, 1))
    
    # Scaling
    scaler_x = StandardScaler()
    scaler_y = StandardScaler()
    
    x_train_scaled = scaler_x.fit_transform(x_train)
    x_test_scaled = scaler_x.transform(x_test)
    y_train_scaled = scaler_y.fit_transform(y_train)
    y_test_scaled = scaler_y.transform(y_test)
    
    # Train model
    model = LinearRegression()
    model.fit(x_train_scaled, y_train_scaled)
    
    # Evaluate
    y_pred_scaled = model.predict(x_test_scaled)
    y_pred = scaler_y.inverse_transform(y_pred_scaled)
    
    mse = mean_squared_error(y_test, y_pred)
    rmse = np.sqrt(mse)  # Calculate RMSE manually for compatibility
    r2 = r2_score(y_test, y_pred)
    
    print(f"\nModel Performance:")
    print(f"RMSE: {rmse:.2f}")
    print(f"MSE: {mse:.2f}")
    print(f"R2 Score: {r2:.4f}")
    
    # Save model and scalers
    model_data = {
        'model': model,
        'scaler_x': scaler_x,
        'scaler_y': scaler_y,
        'feature_names': feature_names,
        'encoder_dict': encoder_dict,
        'corr_col': list(corr_col),
        'metrics': {
            'rmse': rmse,
            'mse': mse,
            'r2_score': r2
        }
    }
    
    with open('house_price_model.pkl', 'wb') as f:
        pickle.dump(model_data, f)
    
    print("\nModel saved successfully as 'house_price_model.pkl'")
    print(f"Features used: {feature_names}")
    
    return model_data

if __name__ == "__main__":
    train_and_save_model()

