from fastapi import FastAPI
from pydantic import BaseModel
import joblib
import numpy as np
import pandas as pd

from fastapi.middleware.cors import CORSMiddleware

# Load everything
model = joblib.load("models/model.pkl")
encoders = joblib.load("models/encoders.pkl")
target_encoder = joblib.load("models/target_encoder.pkl")

# 🔥 IMPORTANT: Load feature names
feature_names = model.get_booster().feature_names

app = FastAPI()

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class UserInput(BaseModel):
    data: dict

@app.post("/predict")
def predict(input_data: UserInput):
    try:
        data = input_data.data

        df = pd.DataFrame([data])

        # Apply encoders (same as training)
        for col, encoder in encoders.items():
            if col in df.columns:
                df[col] = encoder.transform(df[col])

        # Ensure all features exist
        for col in feature_names:
            if col not in df.columns:
                df[col] = 0  # default value

        # Reorder columns EXACTLY like training
        df = df[feature_names]

        prediction = model.predict(df)

        label = target_encoder.inverse_transform(prediction)

        return {
            "prediction": label[0]
        }

    except Exception as e:
        return {"error": str(e)}