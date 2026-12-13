
from fastapi import APIRouter
from pydantic import BaseModel, Field

router = APIRouter(
    prefix="/api/irrigation-advisory",
    tags=["Irrigation Advisory"]
)


class IrrigationInput(BaseModel):
    crop: str = Field(min_length=2, max_length=50)
    irrigation: str = Field(
        pattern="^(canal|tubewell|barani)$"
    )


@router.post("/")
def irrigation_advisory(data: IrrigationInput):

    crop = data.crop.strip().title()
    source = data.irrigation

    if source == "canal":
        advice = [
            "Canal water ki availability aur warabandi schedule check karein.",
            "Khet mein pani zaroorat ke mutabiq dein.",
            "Pani ka zaya rokne ke liye water channels ki marammat karein."
        ]

    elif source == "tubewell":
        advice = [
            "Tube well ka pani istemal karne se pehle uski quality check karwayein.",
            "Soil moisture ke mutabiq irrigation karein.",
            "Pani aur bijli bachane ke liye zaroorat se zyada irrigation na karein."
        ]

    else:
        advice = [
            "Barish ke pani ko store karne ki koshish karein.",
            "Soil moisture ko regular check karein.",
            "Mulching se mitti ki nami bachane mein madad mil sakti hai."
        ]

    return {
        "status": "success",
        "crop": crop,
        "irrigation_source": source,
        "advisory": advice,
        "message": f"Irrigation advisory generated for {crop}."
    }
