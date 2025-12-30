from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import shutil
import os
import pandas as pd
from pydantic import BaseModel
from typing import List
from ml_logic import analyze_data, train_model_logic

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

UPLOAD_DIR = "uploads"
os.makedirs(UPLOAD_DIR, exist_ok=True)

class TrainRequest(BaseModel):
    selected_features: List[str]
    target_column: str

@app.get("/")
def read_root():
    return {"message": "Attrition Prediction API is running"}

@app.post("/api/upload")
async def upload_file(file: UploadFile = File(...)):
    file_path = os.path.join(UPLOAD_DIR, "data.csv")
    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)
    
    # Quick check if readable
    try:
        df = pd.read_csv(file_path)
        return {"message": "File uploaded successfully", "columns": df.columns.tolist(), "preview": df.head().to_dict()}
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Invalid CSV file: {str(e)}")

@app.get("/api/analyze")
def analyze():
    file_path = os.path.join(UPLOAD_DIR, "data.csv")
    if not os.path.exists(file_path):
        raise HTTPException(status_code=400, detail="No file uploaded")
    
    return analyze_data(file_path)

@app.post("/api/train")
def train(request: TrainRequest):
    file_path = os.path.join(UPLOAD_DIR, "data.csv")
    if not os.path.exists(file_path):
        raise HTTPException(status_code=400, detail="No file uploaded")
    
    return train_model_logic(file_path, request.selected_features, request.target_column)
