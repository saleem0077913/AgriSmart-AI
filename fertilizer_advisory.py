
from fastapi import APIRouter
from pydantic import BaseModel, Field

router = APIRouter(
    prefix="/api/fertilizer-advisory",
    tags=["Fertilizer Advisory"]
)


class FertilizerInput(BaseModel):
    crop: str = Field(min_length=2, max_length=50)
    growth_stage: str = Field(
        pattern="^(Seedling|Vegetative|Flowering|Maturity)$"
    )
    nitrogen: float = Field(ge=0, le=200)
    phosphorus: float = Field(ge=0, le=200)
    potassium: float = Field(ge=0, le=200)


@router.post("/")
def fertilizer_advisory(data: FertilizerInput):

    crop = data.crop.strip().title()

    nutrients = {
        "Nitrogen": data.nitrogen,
        "Phosphorus": data.phosphorus,
        "Potassium": data.potassium
    }

    advice = []

    if data.nitrogen < 40:
        advice.append(
            "Nitrogen level is relatively low. "
            "Check soil test results before applying nitrogen fertilizer."
        )
    elif data.nitrogen > 120:
        advice.append(
            "Nitrogen level is relatively high. "
            "Avoid additional nitrogen without soil-test guidance."
        )
    else:
        advice.append(
            "Nitrogen level is within the advisory range used by this basic tool."
        )

    if data.phosphorus < 20:
        advice.append(
            "Phosphorus level is relatively low. "
            "Consider soil-test-based phosphorus management."
        )
    elif data.phosphorus > 100:
        advice.append(
            "Phosphorus level is relatively high. "
            "Avoid unnecessary phosphorus application."
        )
    else:
        advice.append(
            "Phosphorus level is within the advisory range used by this basic tool."
        )

    if data.potassium < 20:
        advice.append(
            "Potassium level is relatively low. "
            "Check soil test recommendations for potassium."
        )
    elif data.potassium > 100:
        advice.append(
            "Potassium level is relatively high. "
            "Avoid additional potassium without testing."
        )
    else:
        advice.append(
            "Potassium level is within the advisory range used by this basic tool."
        )

    return {
        "status": "success",
        "crop": crop,
        "growth_stage": data.growth_stage,
        "soil_nutrients": nutrients,
        "advisory": advice,
        "note": (
            "This is preliminary nutrient guidance, not a fertilizer dose. "
            "Actual fertilizer requirements depend on soil testing, "
            "crop variety, field conditions and local agricultural advice."
        )
    }
