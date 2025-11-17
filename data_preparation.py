"""
Data Preparation Script for ML Comparison Project
This script loads and prepares the Breast Cancer Wisconsin dataset
"""

import pandas as pd
import numpy as np
from sklearn.datasets import load_breast_cancer
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler

# Set random seed
np.random.seed(42)

print("="*60)
print("LOADING BREAST CANCER WISCONSIN DATASET")
print("="*60)

# Load dataset
data = load_breast_cancer()
X = pd.DataFrame(data.data, columns=data.feature_names)
y = pd.Series(data.target, name='target')

print(f"\nDataset Shape: {X.shape}")
print(f"Number of samples: {X.shape[0]}")
print(f"Number of features: {X.shape[1]}")

print(f"\nTarget Distribution:")
print(f"Malignant (0): {(y == 0).sum()} samples")
print(f"Benign (1): {(y == 1).sum()} samples")

# Split data
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42, stratify=y
)

print(f"\nTraining set: {X_train.shape[0]} samples")
print(f"Testing set: {X_test.shape[0]} samples")

# Standardize features
scaler = StandardScaler()
X_train_scaled = scaler.fit_transform(X_train)
X_test_scaled = scaler.transform(X_test)

# Save to CSV
train_data = pd.DataFrame(X_train_scaled, columns=data.feature_names)
train_data['target'] = y_train.values

test_data = pd.DataFrame(X_test_scaled, columns=data.feature_names)
test_data['target'] = y_test.values

train_data.to_csv('data/train_data.csv', index=False)
test_data.to_csv('data/test_data.csv', index=False)

print("\n✓ Data saved to CSV files:")
print("  - data/train_data.csv")
print("  - data/test_data.csv")

print("\n" + "="*60)
print("DATA PREPARATION COMPLETE!")
print("="*60)
