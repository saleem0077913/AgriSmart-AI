
from pathlib import Path

import joblib
import pandas as pd

from fastapi import APIRouter
from pydantic import BaseModel, Field


router = APIRouter(
    prefix="/api/crop-recommendation",
    tags=["Crop Recommendation"]
)

# Load trained AI model
MODEL_PATH = Path(__file__).resolve().parent / "crop_recommendation_model.joblib"
model = joblib.load(MODEL_PATH)


class CropRecommendationInput(BaseModel):
    nitrogen: float = Field(ge=0, le=200)
    phosphorus: float = Field(ge=0, le=200)
    potassium: float = Field(ge=0, le=200)
    temperature: float = Field(ge=-10, le=60)
    humidity: float = Field(ge=0, le=100)
    ph: float = Field(ge=0, le=14)
    rainfall: float = Field(ge=0, le=5000)
    irrigation: str = Field(pattern="^(canal|tubewell|barani)$")


@router.post("/")
def recommend_crop(data: CropRecommendationInput):

    input_data = pd.DataFrame([{
        "N": data.nitrogen,
        "P": data.phosphorus,
        "K": data.potassium,
        "temperature": data.temperature,
        "humidity": data.humidity,
        "ph": data.ph,
        "rainfall": data.rainfall
    }])

    prediction = model.predict(input_data)[0]

    probabilities = model.predict_proba(input_data)[0]
    confidence = float(max(probabilities) * 100)

    return {
        "status": "success",
        "recommended_crop": str(prediction),
        "irrigation_source": data.irrigation,
        "confidence": round(confidence, 2),
        "message": "Crop recommendation generated successfully using the trained AI model."
    }
