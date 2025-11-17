# Machine Learning Comparison Project

A simple comparison of two classification algorithms for breast cancer prediction.

## Project Overview

This project compares **Logistic Regression** and **Random Forest** algorithms for classifying breast tumors as malignant or benign using the Breast Cancer Wisconsin dataset.

## Dataset

- **Source**: Breast Cancer Wisconsin (Diagnostic) dataset from scikit-learn
- **Samples**: 569 total (455 training, 114 testing)
- **Features**: 30 numerical features describing cell nuclei characteristics
- **Classes**: Malignant (0) and Benign (1)

## Project Structure

```
ai_project/
├── data/                           # Data files
│   ├── train_data.csv             # Training data
│   └── test_data.csv              # Testing data
├── results/                        # Model results
│   ├── logistic_regression_results.csv
│   └── random_forest_results.csv
├── data_preparation.py             # Data loading and preprocessing
├── model_logistic_regression.py    # Logistic Regression model
├── model_random_forest.py          # Random Forest model
├── generate_paper.py               # Generate project paper
├── requirements.txt                # Python dependencies
├── ML_Comparison_Project_Paper.docx # Final project paper
└── README.md                       # This file
```

## How to Run

### 1. Install Dependencies

```bash
pip install -r requirements.txt
```

### 2. Prepare the Data

```bash
python3 data_preparation.py
```

This will:
- Load the Breast Cancer Wisconsin dataset
- Split into training (80%) and testing (20%) sets
- Standardize features
- Save to CSV files in the `data/` directory

### 3. Run Logistic Regression Model

```bash
python3 model_logistic_regression.py
```

This will:
- Load the preprocessed data
- Train a Logistic Regression classifier
- Evaluate performance
- Save results to `results/logistic_regression_results.csv`

### 4. Run Random Forest Model

```bash
python3 model_random_forest.py
```

This will:
- Load the preprocessed data
- Train a Random Forest classifier (100 trees)
- Evaluate performance
- Save results to `results/random_forest_results.csv`

### 5. Generate Project Paper (Optional)

```bash
python3 generate_paper.py
```

This creates a comprehensive project paper in DOCX format.

## Results Summary

| Metric | Logistic Regression | Random Forest |
|--------|-------------------|---------------|
| Accuracy | 98.25% | 95.61% |
| Precision | 98.61% | 95.89% |
| Recall | 98.61% | 97.22% |
| F1-Score | 98.61% | 96.55% |
| Training Time | 0.0086s | 0.1903s |

## Key Findings

- **Logistic Regression** achieved slightly higher accuracy (98.25% vs 95.61%)
- **Logistic Regression** trained much faster (22x faster)
- Both models showed excellent performance with very few misclassifications
- The dataset appears to be largely linearly separable, favoring Logistic Regression

## Algorithms Explained

### Logistic Regression
- A simple linear classification algorithm
- Fast training and prediction
- Highly interpretable
- Works well when classes are linearly separable

### Random Forest
- An ensemble of 100 decision trees
- Can capture non-linear relationships
- Provides feature importance
- More robust but slower to train

## Requirements

- Python 3.7+
- pandas
- numpy
- scikit-learn
- python-docx (for generating the paper)

## Author Notes

This is a beginner-level university project designed to demonstrate:
- Basic machine learning workflow
- Model comparison methodology
- Performance evaluation metrics
- Scientific reporting in DOCX format

The code is intentionally kept simple and well-commented for educational purposes.
