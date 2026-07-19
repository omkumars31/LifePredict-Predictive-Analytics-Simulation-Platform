from fastapi import FastAPI
from pydantic import BaseModel
import joblib
import pandas as pd

from fastapi.middleware.cors import CORSMiddleware

# Load model + encoders
model = joblib.load("models/model.pkl")
encoders = joblib.load("models/encoders.pkl")
target_encoder = joblib.load("models/target_encoder.pkl")

# Get feature names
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
    age: int
    income: float
    health_score: float
    cholesterol: float = 0
    blood_pressure_sys: float = 0
    gender: str = "male"


@app.post("/predict")
def predict(input_data: UserInput):
    try:
        # Convert to DataFrame
        df = pd.DataFrame([input_data.dict()])

        # 🔥 NORMALIZATION FIX (VERY IMPORTANT)
        if "gender" in df.columns:
            df["gender"] = df["gender"].astype(str).str.strip().str.capitalize()

        # Apply encoders
        for col, encoder in encoders.items():
            if col in df.columns:
                try:
                    df[col] = encoder.transform(df[col])
                except Exception:
                    # fallback if unseen label
                    df[col] = 0

        # Fill missing columns
        for col in feature_names:
            if col not in df.columns:
                df[col] = 0

        # Ensure correct order
        df = df[feature_names]

        # Predict
        prediction = model.predict(df)

        # Convert back to label
        label = target_encoder.inverse_transform(prediction)

        return {
            "prediction": label[0]
        }

    except Exception as e:
        return {"error": str(e)}