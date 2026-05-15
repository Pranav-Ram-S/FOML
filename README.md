# Student Final Score Predictor

A full-stack ML web application that predicts a student's final exam score based on their internal exam scores, assignment marks, and attendance percentage.

## Features
- **Synthetic Dataset Generation:** pure Python data generation without any external dataset ("antigravity" approach)
- **Machine Learning Models:** Trained using scikit-learn (LinearRegression, RandomForestRegressor, MLPRegressor).
- **Full-stack Architecture:** Python Flask backend and React/Vite frontend.
- **Beautiful UI:** Tailored with a custom Tailwind color palette, Recharts for visualizations, and Framer Motion for elegant step-by-step animations.
- **What-if Simulator:** Adjust marks to simulate their impact on the final score prediction.
- **Model Dashboard:** View model performance metrics and feature importances.

## Architecture

```text
+-----------------------+          HTTP JSON          +-------------------------+
|     React Frontend    | <-------------------------> |       Flask API         |
|                       |                             |                         |
| - Stepper UI          |                             | - /api/predict          |
| - Trend Charts        |                             | - /api/metrics          |
| - What-If Simulator   |                             | - /api/trend            |
| - Model Metrics Panel |                             | - /api/whatif           |
+-----------------------+                             +-----------+-------------+
                                                                  |
                                                                  v
                                                      +-------------------------+
                                                      |   ML Models (Joblib)    |
                                                      |                         |
                                                      | - Linear Regression     |
                                                      | - Random Forest         |
                                                      | - Neural Network (MLP)  |
                                                      +-------------------------+
```

## Setup Instructions

### Backend Setup
```bash
cd backend
python -m venv venv
# Windows
venv\Scripts\activate
# Mac/Linux
source venv/bin/activate

pip install -r requirements.txt
python generate_dataset.py      # Creates dataset/students.csv
python train_model.py           # Trains models, saves to models/
python app.py                   # Starts Flask on port 5000
```

### Frontend Setup
```bash
cd frontend
npm install
npm run dev                     # Starts Vite on port 5173
```

## API Reference

| Method | Endpoint | Purpose |
| ------ | -------- | ------- |
| POST | `/api/predict` | Predict final score for one student |
| GET | `/api/metrics` | Get model metrics + feature importance |
| GET | `/api/trend` | Get normalized score trend array |
| POST | `/api/whatif` | Simulate score with modified marks |

## Dataset Generation ("Antigravity" Concept)
This project uses a synthetic dataset of 2,000 student records generated entirely from scratch using `numpy` and `faker`. This zero-dependency approach (on external CSVs) is affectionately known as the "antigravity" approach. It features normally distributed variables, bimodal attributes (for attendance), and controlled statistical noise to ensure the dataset is realistic, complex, and non-linear.
