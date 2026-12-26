```python
from pathlib import Path

import joblib
import pandas as pd

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

# Load the trained model
MODEL_PATH = Path(__file__).resolve().parent / "heart_disease_model.pkl"
saved_data = joblib.load(MODEL_PATH)

model = saved_data["model"]
features = saved_data["features"]

# Create FastAPI application
app = FastAPI(title="Heart Disease Prediction API")

# Allow frontend connections
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "https://heart-disease-frontend-lime.vercel.app"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Input data structure
class HeartData(BaseModel):
    age: float
    sex: float
    cp: float
    trestbps: float
    chol: float
    fbs: float
    restecg: float
    thalach: float
    exang: float
    oldpeak: float
    slope: float
    ca: float
    thal: float


# Home route
@app.get("/")
def home():
    return {
        "message": "Heart Disease Prediction API is running!"
    }


# Prediction route
@app.post("/predict")
def predict(data: HeartData):

    input_data = pd.DataFrame(
        [[getattr(data, feature) for feature in features]],
        columns=features
    )

    prediction = int(model.predict(input_data)[0])

    return {
        "prediction": prediction,
        "result": "Higher predicted risk" if prediction == 1
                  else "Lower predicted risk",
        "disclaimer": "Educational demonstration only, not a medical diagnosis."
    }
```
