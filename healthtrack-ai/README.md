# HealthTrack AI – Symptom-Based Disease Prediction System

An educational machine learning web application that analyzes user-selected symptoms and predicts possible diseases using trained machine learning models.

## 1. Project Overview

HealthTrack AI is a machine learning-based web application developed using Python, Flask, HTML, CSS, and JavaScript.

The application allows users to select symptoms from a predefined list. A trained machine learning model processes the selected symptoms and returns the top three possible disease predictions with model probability scores.

The main objective is to demonstrate how machine learning can be integrated into a web application to analyze symptom data and present model predictions through a user-friendly healthcare dashboard.

**Important:** This project is for educational and research purposes only. It is not a medical diagnostic system and must not be used to make healthcare decisions.

## 2. Key Features

- Symptom selection through an interactive dashboard.
- Search and filter available symptoms.
- Machine learning-based disease prediction.
- Displays the top three predicted conditions.
- Shows model probability scores for predictions.
- Responsive and user-friendly interface.
- Flask backend for prediction processing.
- Pre-trained machine learning model loaded from saved files.
- Input validation and error handling.

## 3. Technology Stack

| Category | Technologies |
|---|---|
| Programming Language | Python |
| Machine Learning | Scikit-learn |
| Data Processing | Pandas, NumPy |
| Data Visualization | Matplotlib, Seaborn |
| Backend | Flask |
| Frontend | HTML, CSS, JavaScript |
| Model Storage | Joblib |
| Development Environment | VS Code, Jupyter Notebook |
| Dataset Source | Kaggle |

## 4. Dataset Information

This project uses the Kaggle dataset:

**Dataset Name:** Disease Prediction Using Machine Learning

**Dataset Link:**  
https://www.kaggle.com/datasets/kaushil268/disease-prediction-using-machine-learning

The dataset contains symptom-related features and a target column representing the disease label.

### Dataset Files

- `Training.csv` – Used to train machine learning models.
- `Testing.csv` – Used to evaluate model performance.

### Dataset Structure

- Input features: Symptoms.
- Target variable: `prognosis`.
- Symptom values: Generally represented as binary values (0 or 1).

**Dataset License:** Check the license and usage conditions on the original Kaggle dataset page before redistributing the dataset or using it commercially. Retain appropriate attribution.

## 5. Machine Learning Workflow

The project follows these steps:

1. Load the training and testing datasets.
2. Inspect the dataset structure and identify missing values.
3. Separate symptom features and the target variable.
4. Perform data validation and preprocessing.
5. Train multiple machine learning classification algorithms.
6. Evaluate the models using accuracy and classification metrics.
7. Compare model performance.
8. Select the best-performing model based on the evaluation results.
9. Save the trained model and symptom feature list.
10. Use the saved model for predictions through Flask.

### Machine Learning Algorithms

The following algorithms are evaluated:

- Decision Tree Classifier
- Random Forest Classifier
- Gradient Boosting Classifier
- Bernoulli Naive Bayes

The best-performing model is selected based on the evaluation results from the notebook.

## 6. Project Folder Structure

```text
HealthTrack-AI/
│
├── app.py
│
├── data/
│   ├── Training.csv
│   └── Testing.csv
│
├── models/
│   ├── best_disease_model.pkl
│   ├── symptom_features.pkl
│   └── model_info.pkl
│
├── notebooks/
│   └── healthtrack_disease_prediction.ipynb
│
├── templates/
│   └── index.html
│
├── static/
│   ├── css/
│   │   └── style.css
│   │
│   └── js/
│       └── script.js
│
└── README.md
```

## 7. Installation and Setup

### Step 1: Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

Move into the project directory:

```bash
cd HealthTrack-AI
```

Replace `YOUR_GITHUB_REPOSITORY_URL` with your actual GitHub repository URL.

### Step 2: Create a Virtual Environment

```bash
python -m venv venv
```

Activate the environment.

**Windows:**

```bash
venv\Scripts\activate
```

**Linux / macOS:**

```bash
source venv/bin/activate
```

### Step 3: Install Dependencies

```bash
pip install flask pandas numpy scikit-learn matplotlib seaborn joblib
```

## 8. Train the Machine Learning Model

Before running the Flask application, make sure the model files exist inside the `models/` directory.

Open the notebook:

```text
notebooks/healthtrack_disease_prediction.ipynb
```

Run the notebook cells in order.

The notebook will:

- Load the dataset.
- Perform exploratory data analysis.
- Train and evaluate the machine learning models.
- Select the best-performing model.
- Save the trained model and feature information.

The generated files are:

```text
models/best_disease_model.pkl
models/symptom_features.pkl
models/model_info.pkl
```

## 9. Run the Flask Application

After generating the model files, open a terminal in the main project directory.

Run:

```bash
python app.py
```

The application will start on the local development server.

Open the following URL in your browser:

http://127.0.0.1:5000

## 10. How to Use the Application

1. Open the HealthTrack AI dashboard.
2. Browse the available symptoms.
3. Search for symptoms using the search field.
4. Select one or more symptoms.
5. Click the **Predict Disease** button.
6. The application sends the selected symptoms to the Flask backend.
7. The backend prepares the input features and passes them to the trained model.
8. The application displays the top three predicted conditions and their model probability scores.

## 11. Application Architecture

```text
User
  |
  v
HTML / CSS / JavaScript
  |
  v
Flask Web Application
  |
  v
Symptom Input Processing
  |
  v
Saved Machine Learning Model
  |
  v
Disease Prediction
  |
  v
Top 3 Predictions
  |
  v
Results Displayed on Dashboard
```

## 12. Model Evaluation

The trained algorithms are evaluated using:

- Accuracy Score
- Precision
- Recall
- F1-Score
- Confusion Matrix
- Classification Report

The notebook compares the evaluated models and selects the best-performing model.

Actual evaluation scores should be taken from the completed notebook rather than assumed or manually estimated.

## 13. Future Enhancements

Possible future improvements include:

- Integrating a larger and more diverse symptom dataset.
- Adding symptom severity and duration.
- Improving model evaluation and validation.
- Adding explainable AI techniques.
- Providing multilingual support.
- Improving accessibility and mobile responsiveness.
- Adding secure user authentication.
- Deploying the application to a cloud platform.
- Validating predictions against appropriate clinical expertise before any real-world healthcare use.

## 14. Limitations and Disclaimer

- Predictions depend on the quality and limitations of the dataset.
- The model may produce incorrect predictions.
- Model probability scores are not medically validated confidence levels.
- The application does not consider a complete medical history, physical examination, or laboratory results.
- The system is not a substitute for a qualified healthcare professional.

**Do not use HealthTrack AI to diagnose, treat, or prevent any disease. Consult a qualified healthcare professional for medical advice.**

## 15. Author

**Jagadeesh Katta**

B.Tech – Computer Science and Engineering

GitHub: https://github.com/DARLING-7

---

*HealthTrack AI – An educational machine learning project exploring symptom-based disease prediction using Python and Flask.*