import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.preprocessing import LabelEncoder
from sklearn.metrics import accuracy_score, confusion_matrix, classification_report

def preprocess_df(df):
    # Handle missing values - simple imputation for now
    df = df.copy()
    df = df.dropna()
    
    # Encode categorical variables
    le_dict = {}
    for col in df.select_dtypes(include=['object']).columns:
        le = LabelEncoder()
        df[col] = le.fit_transform(df[col])
        le_dict[col] = le
        
    return df, le_dict

def analyze_data(file_path):
    df = pd.read_csv(file_path)
    
    # Basic Feature Importance using a quick Random Forest
    # Assuming 'Attrition' is the target if present, otherwise guess or return just columns
    target = 'Attrition' if 'Attrition' in df.columns else df.columns[-1]
    
    # Basic preprocessing for analysis
    df_processed, _ = preprocess_df(df)
    
    if target not in df_processed:
        return {"columns": df.columns.tolist(), "suggested_features": []}

    X = df_processed.drop(columns=[target])
    y = df_processed[target]
    
    model = RandomForestClassifier(n_estimators=50, random_state=42)
    model.fit(X, y)
    
    importances = model.feature_importances_
    features = X.columns
    
    # Sort by importance
    indices = np.argsort(importances)[::-1]
    sorted_features = [features[i] for i in indices]
    sorted_importances = [float(importances[i]) for i in indices] # Convert to float for JSON serialization
    
    return {
        "columns": df.columns.tolist(),
        "target_candidate": target,
        "feature_importance": {
            "features": sorted_features,
            "scores": sorted_importances
        }
    }

def train_model_logic(file_path, selected_features, target_col):
    df = pd.read_csv(file_path)
    
    df_processed, _ = preprocess_df(df)
    
    if target_col not in df_processed.columns:
         return {"error": "Target column not found"}
         
    X = df_processed[selected_features]
    y = df_processed[target_col]
    
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
    
    model = RandomForestClassifier(n_estimators=100, random_state=42)
    model.fit(X_train, y_train)
    
    y_pred = model.predict(X_test)
    
    acc = accuracy_score(y_test, y_pred)
    cm = confusion_matrix(y_test, y_pred).tolist()
    report = classification_report(y_test, y_pred, output_dict=True)
    
    return {
        "accuracy": acc,
        "confusion_matrix": cm,
        "classification_report": report
    }
