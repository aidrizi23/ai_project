"""
Generate Project Paper in DOCX format
"""

from docx import Document
from docx.shared import Inches, Pt, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
import pandas as pd

# Create document
doc = Document()

# Title
title = doc.add_heading('Comparison of Machine Learning Algorithms for Breast Cancer Classification', 0)
title.alignment = WD_ALIGN_PARAGRAPH.CENTER

# Add a subtitle
subtitle = doc.add_paragraph('A Comparative Study of Logistic Regression and Random Forest')
subtitle.alignment = WD_ALIGN_PARAGRAPH.CENTER
subtitle.runs[0].font.size = Pt(14)
subtitle.runs[0].font.italic = True

doc.add_paragraph()

# Abstract
doc.add_heading('Abstract', 1)
abstract = doc.add_paragraph(
    'This project compares two popular machine learning classification algorithms - '
    'Logistic Regression and Random Forest - for predicting breast cancer diagnosis. '
    'Using the Breast Cancer Wisconsin dataset with 569 samples and 30 features, '
    'we trained and evaluated both models. The results show that Logistic Regression '
    'achieved 98.25% accuracy while Random Forest achieved 95.61% accuracy. '
    'Both models demonstrated strong performance, with Logistic Regression showing '
    'slightly better results despite being the simpler algorithm.'
)

# Introduction
doc.add_heading('1. Introduction', 1)
doc.add_paragraph(
    'Breast cancer is one of the most common cancers affecting women worldwide. '
    'Early detection and accurate diagnosis are crucial for effective treatment. '
    'Machine learning algorithms can assist medical professionals by analyzing '
    'diagnostic measurements to predict whether a tumor is malignant or benign.'
)

doc.add_paragraph(
    'This project compares two fundamental classification algorithms:'
)

p = doc.add_paragraph('', style='List Bullet')
p.add_run('Logistic Regression: ').bold = True
p.add_run('A simple, interpretable linear classification algorithm')

p = doc.add_paragraph('', style='List Bullet')
p.add_run('Random Forest: ').bold = True
p.add_run('An ensemble method that combines multiple decision trees')

# Dataset
doc.add_heading('2. Dataset', 1)
doc.add_paragraph(
    'We used the Breast Cancer Wisconsin (Diagnostic) dataset, which contains '
    'measurements from digitized images of breast mass samples. The dataset includes:'
)

p = doc.add_paragraph('', style='List Bullet')
p.add_run('Total Samples: ').bold = True
p.add_run('569 cases')

p = doc.add_paragraph('', style='List Bullet')
p.add_run('Features: ').bold = True
p.add_run('30 numerical features describing cell nuclei characteristics')

p = doc.add_paragraph('', style='List Bullet')
p.add_run('Classes: ').bold = True
p.add_run('Malignant (212 samples, 37.3%) and Benign (357 samples, 62.7%)')

p = doc.add_paragraph('', style='List Bullet')
p.add_run('Data Split: ').bold = True
p.add_run('80% training (455 samples), 20% testing (114 samples)')

doc.add_paragraph(
    'The features include measurements such as radius, texture, perimeter, area, '
    'smoothness, compactness, concavity, and symmetry of cell nuclei. '
    'All features were standardized to have mean=0 and standard deviation=1.'
)

# Methodology
doc.add_heading('3. Methodology', 1)

doc.add_heading('3.1 Data Preprocessing', 2)
doc.add_paragraph(
    'The following preprocessing steps were applied:'
)
doc.add_paragraph('1. Load the dataset from scikit-learn', style='List Number')
doc.add_paragraph('2. Split data into 80% training and 20% testing sets', style='List Number')
doc.add_paragraph('3. Standardize features using StandardScaler', style='List Number')
doc.add_paragraph('4. Save processed data to CSV files for reproducibility', style='List Number')

doc.add_heading('3.2 Model Training', 2)

doc.add_paragraph()
p = doc.add_paragraph()
p.add_run('Logistic Regression').bold = True
doc.add_paragraph(
    'Logistic Regression is a linear model that predicts the probability of a sample '
    'belonging to a particular class. It uses the sigmoid function to map predictions '
    'to values between 0 and 1. We used the LBFGS solver with 1000 maximum iterations.'
)

doc.add_paragraph()
p = doc.add_paragraph()
p.add_run('Random Forest').bold = True
doc.add_paragraph(
    'Random Forest is an ensemble learning method that builds 100 decision trees and '
    'combines their predictions through voting. Each tree is trained on a random '
    'subset of the data, which helps prevent overfitting and improves generalization.'
)

doc.add_heading('3.3 Evaluation Metrics', 2)
doc.add_paragraph(
    'We evaluated both models using the following metrics:'
)

p = doc.add_paragraph('', style='List Bullet')
p.add_run('Accuracy: ').bold = True
p.add_run('Percentage of correct predictions')

p = doc.add_paragraph('', style='List Bullet')
p.add_run('Precision: ').bold = True
p.add_run('Of all predicted benign cases, how many were actually benign')

p = doc.add_paragraph('', style='List Bullet')
p.add_run('Recall: ').bold = True
p.add_run('Of all actual benign cases, how many were correctly identified')

p = doc.add_paragraph('', style='List Bullet')
p.add_run('F1-Score: ').bold = True
p.add_run('Harmonic mean of precision and recall')

# Results
doc.add_heading('4. Results', 1)

doc.add_heading('4.1 Performance Comparison', 2)

# Load results
lr_results = pd.read_csv('results/logistic_regression_results.csv')
rf_results = pd.read_csv('results/random_forest_results.csv')

# Create comparison table
doc.add_paragraph('Table 1: Performance Metrics Comparison')

table = doc.add_table(rows=6, cols=3)
table.style = 'Light Grid Accent 1'

# Header row
header_cells = table.rows[0].cells
header_cells[0].text = 'Metric'
header_cells[1].text = 'Logistic Regression'
header_cells[2].text = 'Random Forest'

# Make header bold
for cell in header_cells:
    cell.paragraphs[0].runs[0].font.bold = True

# Data rows
metrics = ['Accuracy', 'Precision', 'Recall', 'F1-Score', 'Training Time (sec)']
lr_values = [
    f"{lr_results['Accuracy'][0]:.4f} (98.25%)",
    f"{lr_results['Precision'][0]:.4f} (98.61%)",
    f"{lr_results['Recall'][0]:.4f} (98.61%)",
    f"{lr_results['F1_Score'][0]:.4f} (98.61%)",
    f"{lr_results['Training_Time'][0]:.4f}"
]
rf_values = [
    f"{rf_results['Accuracy'][0]:.4f} (95.61%)",
    f"{rf_results['Precision'][0]:.4f} (95.89%)",
    f"{rf_results['Recall'][0]:.4f} (97.22%)",
    f"{rf_results['F1_Score'][0]:.4f} (96.55%)",
    f"{rf_results['Training_Time'][0]:.4f}"
]

for i, (metric, lr_val, rf_val) in enumerate(zip(metrics, lr_values, rf_values), 1):
    row_cells = table.rows[i].cells
    row_cells[0].text = metric
    row_cells[1].text = lr_val
    row_cells[2].text = rf_val

doc.add_paragraph()

doc.add_heading('4.2 Key Findings', 2)

p = doc.add_paragraph('', style='List Bullet')
p.add_run('Logistic Regression ').bold = True
p.add_run('achieved the highest accuracy at 98.25%, correctly classifying 112 out of 114 test samples')

p = doc.add_paragraph('', style='List Bullet')
p.add_run('Random Forest ').bold = True
p.add_run('achieved 95.61% accuracy, correctly classifying 109 out of 114 test samples')

p = doc.add_paragraph('', style='List Bullet')
p.add_run('Training Speed: ').bold = True
p.add_run('Logistic Regression trained 22x faster (0.0086s vs 0.1903s)')

p = doc.add_paragraph('', style='List Bullet')
p.add_run('Both models ').bold = True
p.add_run('showed high precision and recall, indicating reliable performance')

doc.add_heading('4.3 Confusion Matrices', 2)

doc.add_paragraph()
p = doc.add_paragraph()
p.add_run('Logistic Regression:').bold = True
doc.add_paragraph(
    '• True Negatives (correctly identified malignant): 41\n'
    '• False Positives (malignant predicted as benign): 1\n'
    '• False Negatives (benign predicted as malignant): 1\n'
    '• True Positives (correctly identified benign): 71'
)

doc.add_paragraph()
p = doc.add_paragraph()
p.add_run('Random Forest:').bold = True
doc.add_paragraph(
    '• True Negatives (correctly identified malignant): 39\n'
    '• False Positives (malignant predicted as benign): 3\n'
    '• False Negatives (benign predicted as malignant): 2\n'
    '• True Positives (correctly identified benign): 70'
)

# Discussion
doc.add_heading('5. Discussion', 1)

doc.add_paragraph(
    'The results demonstrate that both algorithms performed exceptionally well on this '
    'breast cancer classification task, though Logistic Regression slightly outperformed '
    'Random Forest.'
)

doc.add_heading('5.1 Why Logistic Regression Performed Better', 2)

p = doc.add_paragraph('', style='List Number')
p.add_run('Linear Separability: ').bold = True
p.add_run('The dataset features may be largely linearly separable, which favors Logistic Regression')

p = doc.add_paragraph('', style='List Number')
p.add_run('Feature Quality: ').bold = True
p.add_run('The 30 standardized features provide strong predictive power without complex interactions')

p = doc.add_paragraph('', style='List Number')
p.add_run('Dataset Size: ').bold = True
p.add_run('With 455 training samples, Random Forest may not have enough data to fully leverage its ensemble approach')

doc.add_heading('5.2 Advantages and Disadvantages', 2)

doc.add_paragraph()
p = doc.add_paragraph()
p.add_run('Logistic Regression Advantages:').bold = True
doc.add_paragraph('• Fast training and prediction', style='List Bullet')
doc.add_paragraph('• Highly interpretable coefficients', style='List Bullet')
doc.add_paragraph('• Works well with linearly separable data', style='List Bullet')
doc.add_paragraph('• Less prone to overfitting on small datasets', style='List Bullet')

doc.add_paragraph()
p = doc.add_paragraph()
p.add_run('Random Forest Advantages:').bold = True
doc.add_paragraph('• Can capture non-linear relationships', style='List Bullet')
doc.add_paragraph('• Provides feature importance rankings', style='List Bullet')
doc.add_paragraph('• Robust to outliers', style='List Bullet')
doc.add_paragraph('• Generally performs well without extensive tuning', style='List Bullet')

# Conclusion
doc.add_heading('6. Conclusion', 1)

doc.add_paragraph(
    'This project successfully compared Logistic Regression and Random Forest for '
    'breast cancer classification. Both models achieved excellent performance, with '
    'Logistic Regression reaching 98.25% accuracy and Random Forest reaching 95.61% accuracy.'
)

doc.add_paragraph(
    'The superior performance of Logistic Regression in this case highlights an important '
    'lesson in machine learning: more complex models are not always better. The choice of '
    'algorithm should depend on the specific characteristics of the dataset, the problem '
    'requirements, and practical considerations such as interpretability and training time.'
)

doc.add_paragraph(
    'For medical diagnosis applications like breast cancer detection, the high accuracy '
    'and interpretability of Logistic Regression make it particularly attractive. However, '
    'Random Forest\'s ability to provide feature importance and handle non-linear patterns '
    'makes it a valuable alternative worth considering.'
)

doc.add_heading('7. Future Work', 1)

doc.add_paragraph('Potential improvements and extensions include:', style='List Bullet')
doc.add_paragraph('Testing additional algorithms (SVM, Neural Networks, XGBoost)', style='List Bullet')
doc.add_paragraph('Performing cross-validation for more robust evaluation', style='List Bullet')
doc.add_paragraph('Hyperparameter tuning using grid search', style='List Bullet')
doc.add_paragraph('Feature selection to identify the most important predictors', style='List Bullet')
doc.add_paragraph('Testing on larger datasets or different medical conditions', style='List Bullet')

# Save document
doc.save('ML_Comparison_Project_Paper.docx')
print("\n" + "="*60)
print("PROJECT PAPER GENERATED SUCCESSFULLY!")
print("="*60)
print("\n✓ Paper saved as: ML_Comparison_Project_Paper.docx")
print("\nThe paper includes:")
print("  • Complete introduction and background")
print("  • Dataset description and methodology")
print("  • Detailed results and comparison table")
print("  • Discussion of findings")
print("  • Conclusions and future work")
print("\n" + "="*60)
