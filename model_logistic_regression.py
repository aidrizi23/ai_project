"""
Logistic Regression Model for Breast Cancer Classification
This model predicts if a tumor is malignant or benign
"""

import pandas as pd
import numpy as np
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score, precision_score, recall_score, f1_score, confusion_matrix
import time

# Set random seed
np.random.seed(42)

print("\n" + "="*60)
print("LOGISTIC REGRESSION MODEL")
print("="*60)

# Load data
print("\n[1] Loading data from CSV files...")
train_data = pd.read_csv('data/train_data.csv')
test_data = pd.read_csv('data/test_data.csv')

X_train = train_data.drop('target', axis=1)
y_train = train_data['target']
X_test = test_data.drop('target', axis=1)
y_test = test_data['target']

print(f"Training samples: {len(X_train)}")
print(f"Testing samples: {len(X_test)}")

# Train model
print("\n[2] Training Logistic Regression...")
start_time = time.time()

model = LogisticRegression(max_iter=1000, random_state=42)
model.fit(X_train, y_train)

training_time = time.time() - start_time
print(f"Training time: {training_time:.4f} seconds")

# Make predictions
print("\n[3] Making predictions...")
y_pred = model.predict(X_test)

# Evaluate
print("\n" + "="*60)
print("RESULTS")
print("="*60)

accuracy = accuracy_score(y_test, y_pred)
precision = precision_score(y_test, y_pred)
recall = recall_score(y_test, y_pred)
f1 = f1_score(y_test, y_pred)

print(f"\nAccuracy:  {accuracy:.4f} ({accuracy*100:.2f}%)")
print(f"Precision: {precision:.4f} ({precision*100:.2f}%)")
print(f"Recall:    {recall:.4f} ({recall*100:.2f}%)")
print(f"F1-Score:  {f1:.4f} ({f1*100:.2f}%)")

print("\nConfusion Matrix:")
cm = confusion_matrix(y_test, y_pred)
print(f"True Negatives:  {cm[0,0]}")
print(f"False Positives: {cm[0,1]}")
print(f"False Negatives: {cm[1,0]}")
print(f"True Positives:  {cm[1,1]}")

# Save results
results_df = pd.DataFrame({
    'Model': ['Logistic Regression'],
    'Accuracy': [accuracy],
    'Precision': [precision],
    'Recall': [recall],
    'F1_Score': [f1],
    'Training_Time': [training_time]
})

results_df.to_csv('results/logistic_regression_results.csv', index=False)
print("\n✓ Results saved to results/logistic_regression_results.csv")

print("\n" + "="*60)
print("COMPLETE!")
print("="*60 + "\n")
