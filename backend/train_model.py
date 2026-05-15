import pandas as pd
import numpy as np
import json
import joblib
import os
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LinearRegression
from sklearn.ensemble import RandomForestRegressor
from sklearn.neural_network import MLPRegressor
from sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score

def train_models():
    # Load dataset
    df = pd.read_csv('dataset/students.csv')
    
    # Filter eligible students
    eligible_df = df[~df['auto_fail']].copy()
    
    X = eligible_df[['internal_1', 'internal_2', 'internal_3', 'assignment_marks']]
    y = eligible_df['final_score']
    
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
    
    # Save train and test sets for verification
    X_train.join(y_train).to_csv('dataset/train_set.csv', index=False)
    X_test.join(y_test).to_csv('dataset/test_set.csv', index=False)
    print(f"Train/Test split implemented: {len(X_train)} training samples, {len(X_test)} testing samples.")
    
    models = {
        'random_forest': RandomForestRegressor(n_estimators=200, max_depth=10, random_state=42)
    }
    
    metrics = {}
    feature_labels = ['Internal 1', 'Internal 2', 'Internal 3', 'Assignment']
    
    os.makedirs('models', exist_ok=True)
    
    for name, model in models.items():
        model.fit(X_train, y_train)
        y_pred = model.predict(X_test)
        
        mae = mean_absolute_error(y_test, y_pred)
        rmse = np.sqrt(mean_squared_error(y_test, y_pred))
        r2 = r2_score(y_test, y_pred)
        
        metrics[name] = {
            'mae': round(mae, 2),
            'rmse': round(rmse, 2),
            'r2': round(r2, 2)
        }
        
        if name == 'random_forest':
            metrics['feature_importance'] = {
                'labels': feature_labels,
                'values': [round(float(v), 2) for v in model.feature_importances_]
            }
            metrics['scatter_plot'] = [
                {"actual": round(float(a), 1), "predicted": round(float(p), 1)}
                for a, p in zip(y_test, y_pred)
            ]
        
        joblib.dump(model, f'models/{name}_model.pkl')
    
    # Histogram of all final scores
    hist, bins = np.histogram(df['final_score'].values, bins=10, range=(0, 100))
    metrics['score_distribution'] = [{"bin": f"{int(bins[i])}-{int(bins[i+1])}", "count": int(hist[i])} for i in range(len(hist))]

    with open('models/metrics.json', 'w') as f:
        json.dump(metrics, f, indent=2)
        
    print("Models trained and metrics saved.")

if __name__ == "__main__":
    train_models()
