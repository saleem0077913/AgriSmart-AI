from google import genai
from google.genai import types
import os
import json
import asyncio
from io import BytesIO
from pathlib import Path
from functools import lru_cache

from dotenv import load_dotenv
from fastapi import APIRouter, File, HTTPException, UploadFile
from PIL import Image, UnidentifiedImageError
from transformers import pipeline
from google import genai


# Load .env from the main backend project folder
PROJECT_ROOT = Path(__file__).resolve().parents[1]
ENV_FILE = PROJECT_ROOT / ".env"
load_dotenv(dotenv_path=ENV_FILE, override=True)

router = APIRouter()

# AI models
MODEL_NAME = "cosmotechmedia/crop_leaf_diseases_vit"
GEMINI_MODEL = "gemini-3.8-flash"

# Upload settings
ALLOWED_TYPES = {
    "image/jpeg",
    "image/png",
    "image/webp",
}
MAX_FILE_SIZE = 5 * 1024 * 1024
# Soil report upload settings
ALLOWED_SOIL_REPORT_TYPES = {
    "application/pdf",
    "image/jpeg",
    "image/png",
    "image/webp"
}

MAX_SOIL_REPORT_SIZE = 10 * 1024 * 1024

def extract_npk_from_soil_report(report_bytes: bytes, mime_type: str) -> dict:
    """Extract NPK values from a soil report without guessing."""

    api_key = os.getenv("GEMINI_API_KEY", "").strip()

    if not api_key:
        raise ValueError("Gemini API key is missing.")

    client = genai.Client(api_key=api_key)

    try:
        prompt = """
        Read this soil test report and extract Nitrogen (N),
        Phosphorus (P), and Potassium (K).

        Return ONLY valid JSON in this exact format:
        {
          "nitrogen": {"value": null, "unit": null},
          "phosphorus": {"value": null, "unit": null},
          "potassium": {"value": null, "unit": null}
        }

        Rules:
        - Extract only values clearly shown in the report.
        - Never guess or calculate missing values.
        - Keep the original units exactly as reported.
        - If a value is missing or unreadable, use null.
        - Do not confuse fertilizer percentages with soil test values.
        """

        report_part = types.Part.from_bytes(
            data=report_bytes,
            mime_type=mime_type
        )

        response = client.models.generate_content(
            model=GEMINI_MODEL,
            contents=[prompt, report_part]
        )

        response_text = (response.text or "").strip()

        if response_text.startswith("```"):
            lines = response_text.splitlines()
            lines = lines[1:]
            if lines and lines[-1].strip() == "```":
                lines = lines[:-1]
            response_text = "\n".join(lines).strip()

        result = json.loads(response_text)

        for nutrient in ["nitrogen", "phosphorus", "potassium"]:
            if nutrient not in result:
                raise ValueError("Invalid soil report response.")

            item = result[nutrient]

            if not isinstance(item, dict):
                raise ValueError("Invalid nutrient data.")

            value = item.get("value")

            if value is not None:
                value = float(value)
                if value < 0:
                    raise ValueError("Invalid negative nutrient value.")
                item["value"] = value

        return result

    finally:
        client.close()


# Predictions below this threshold are treated as uncertain
CONFIDENCE_THRESHOLD = 50.0

@router.post("/analyze-soil-report")
async def analyze_soil_report(soil_report: UploadFile = File(...)):

    if soil_report.content_type not in ALLOWED_SOIL_REPORT_TYPES:
        raise HTTPException(
            status_code=400,
            detail="Upload a PDF, JPG, PNG or WEBP soil report."
        )

    report_bytes = await soil_report.read()

    if not report_bytes:
        raise HTTPException(
            status_code=400,
            detail="The soil report is empty."
        )

    if len(report_bytes) > MAX_SOIL_REPORT_SIZE:
        raise HTTPException(
            status_code=413,
            detail="Soil report must be 10 MB or smaller."
        )

    if soil_report.content_type == "application/pdf":
        if not report_bytes.startswith(b"%PDF"):
            raise HTTPException(
                status_code=400,
                detail="Invalid PDF file."
            )
    else:
        try:
            with Image.open(BytesIO(report_bytes)) as report_image:
                report_image.verify()
        except (UnidentifiedImageError, OSError, ValueError):
            raise HTTPException(
                status_code=400,
                detail="Invalid soil report image."
            )

    try:
        nutrients = await asyncio.to_thread(
            extract_npk_from_soil_report,
            report_bytes,
            soil_report.content_type
        )

        return {
            "status": "success",
            "filename": soil_report.filename,
            "soil_nutrients": nutrients,
            "note": (
                "Only values readable in the uploaded report are returned. "
                "Missing values are not guessed. Check nutrient units "
                "before using them for fertilizer calculations."
            )
        }

    except Exception as error:
        print("Soil report extraction error:", type(error).__name__, str(error))

        raise HTTPException(
            status_code=503,
            detail="Unable to read the soil report. Check Gemini API configuration and try again."
        )


@lru_cache(maxsize=1)
def get_classifier():
    """Load the crop-disease image model once and reuse it."""
    return pipeline(
        "image-classification",
        model=MODEL_NAME,
        device=-1,
    )


def format_label(label: str) -> dict:
    """Convert labels such as Wheat___Brown_Rust into readable names."""
    parts = label.replace("/", " ").split("___", 1)

    if len(parts) == 2:
        crop = parts[0].replace("_", " ").strip()
        condition = parts[1].replace("_", " ").strip()
    else:
        crop = "Unknown crop"
        condition = label.replace("_", " ").strip()

    return {
        "label": label,
        "crop": crop,
        "condition": condition,
    }


def safe_fallback_guidance(crop: str, condition: str) -> dict:
    """Return cautious general guidance if Gemini is unavailable."""

    healthy = condition.strip().lower() == "healthy"

    if healthy:
        details = (
            f"The model predicts that the {crop} plant may be healthy. "
            "This prediction is not a guarantee."
        )

        checks = [
            "Check both sides of the leaves.",
            "Look for spots, wilting, insects, or unusual growth.",
            "Monitor the plant over the next few days.",
        ]

        management = [
            "Continue normal crop care appropriate to the crop.",
            "Avoid unnecessary pesticide application.",
            "Seek local advice if symptoms appear or worsen.",
        ]

    else:
        details = (
            f"The image model suspects {condition} in {crop}. "
            "This prediction is not a confirmed diagnosis."
        )

        checks = [
            "Inspect both sides of leaves and compare affected and healthy plants.",
            "Check whether symptoms are spreading across the field.",
            "Look for insects, water stress, and other possible causes.",
        ]

        management = [
            "Take clear photos of affected leaves and the whole plant.",
            "Avoid moving potentially infected plant material between fields.",
            "Ask a local agricultural extension officer to confirm the cause.",
            "Do not apply a pesticide until the problem is confirmed.",
        ]

    return {
        "disease_details": details,
        "what_to_check": checks,
        "safe_management_steps": management,
        "general_prevention": [
            "Use clean tools and healthy planting material.",
            "Monitor crops regularly and manage water appropriately.",
            "Follow locally recommended crop hygiene practices.",
        ],
        "farmer_advisory": (
            "This is general guidance, not a confirmed diagnosis. "
            "Consult a local agriculture expert before treatment."
        ),
    }


def generate_guidance(crop: str, condition: str) -> tuple[dict, bool]:
    """
    Return (guidance, gemini_used).

    gemini_used is True only when Gemini successfully generates
    and returns valid guidance.
    """

    api_key = os.getenv("GEMINI_API_KEY", "").strip()

    if not api_key:
        print("Gemini guidance unavailable: API key is missing.")
        return safe_fallback_guidance(crop, condition), False

    client = None

    try:
        client = genai.Client(api_key=api_key)

        prompt = f"""
You provide cautious plant-health education to farmers.

The image-classification model predicted:
Crop: {crop}
Predicted condition: {condition}

Important rules:
- This is a model prediction, not a confirmed diagnosis.
- Do not claim you independently verified the disease.
- Do not invent facts, research, or sources.
- If the condition is uncertain, recommend expert confirmation.
- Never provide pesticide names, chemical rates, or dosage instructions.
- Never recommend mixing chemicals or unsafe home remedies.
- If the condition is Healthy, do not invent a disease.
- Give practical, cautious advice in simple English.
- Keep each list item short.
- Do not claim that a treatment will definitely work.

Return ONLY a valid JSON object with exactly these keys:
{{
  "disease_details": "Short explanation and uncertainty",
  "what_to_check": ["check 1", "check 2", "check 3"],
  "safe_management_steps": ["step 1", "step 2", "step 3"],
  "general_prevention": ["tip 1", "tip 2", "tip 3"],
  "farmer_advisory": "Short safety advice"
}}
"""

        response = client.models.generate_content(
            model=GEMINI_MODEL,
            contents=prompt,
        )

        response_text = (response.text or "").strip()

        # Remove Markdown code fences if the model returns them
        if response_text.startswith("```"):
            lines = response_text.splitlines()

            if lines and lines[0].strip().startswith("```"):
                lines = lines[1:]

            if lines and lines[-1].strip() == "```":
                lines = lines[:-1]

            response_text = "\n".join(lines).strip()

        guidance = json.loads(response_text)

        required_keys = [
            "disease_details",
            "what_to_check",
            "safe_management_steps",
            "general_prevention",
            "farmer_advisory",
        ]

        for key in required_keys:
            if key not in guidance:
                raise ValueError(f"Missing guidance field: {key}")

        for key in ["disease_details", "farmer_advisory"]:
            if not isinstance(guidance[key], str):
                raise ValueError(f"Invalid guidance field: {key}")

        for key in [
            "what_to_check",
            "safe_management_steps",
            "general_prevention",
        ]:
            if (
                not isinstance(guidance[key], list)
                or not all(
                    isinstance(item, str) for item in guidance[key]
                )
            ):
                raise ValueError(f"Invalid guidance list: {key}")

        print("Gemini guidance generated successfully.")
        return guidance, True

    except Exception as error:
        print(
            "Gemini guidance error:",
            type(error).__name__,
            str(error),
        )

        return safe_fallback_guidance(crop, condition), False

    finally:
        if client is not None:
            try:
                client.close()
            except Exception:
                pass


@router.post("/analyze")
async def analyze_disease(file: UploadFile = File(...)):

    # Check file type
    if file.content_type not in ALLOWED_TYPES:
        raise HTTPException(
            status_code=400,
            detail="Upload a JPG, PNG, or WEBP image.",
        )

    # Read uploaded image
    image_bytes = await file.read()

    if not image_bytes:
        raise HTTPException(
            status_code=400,
            detail="The uploaded image is empty.",
        )

    if len(image_bytes) > MAX_FILE_SIZE:
        raise HTTPException(
            status_code=413,
            detail="Image must be 5 MB or smaller.",
        )

    # Validate image before running AI
    try:
        with Image.open(BytesIO(image_bytes)) as uploaded_image:
            uploaded_image.verify()

        with Image.open(BytesIO(image_bytes)) as uploaded_image:
            image = uploaded_image.convert("RGB")

    except (UnidentifiedImageError, OSError, ValueError):
        raise HTTPException(
            status_code=400,
            detail="The uploaded file is not a valid image.",
        )

    # Run crop-disease model
    try:
        classifier = get_classifier()

        predictions = await asyncio.to_thread(
            classifier,
            image,
            top_k=3,
        )

    except Exception as error:
        print(
            "Crop-disease model error:",
            type(error).__name__,
            str(error),
        )

        raise HTTPException(
            status_code=503,
            detail=(
                "The crop-disease model could not run. "
                "Check the server terminal and internet connection."
            ),
        )

    if not predictions:
        raise HTTPException(
            status_code=500,
            detail="The AI model returned no predictions.",
        )

    # Prepare top predictions
    top_prediction = predictions[0]
    confidence_score = float(top_prediction["score"])
    confidence_percent = round(confidence_score * 100, 2)

    top_details = []

    for prediction in predictions:
        details = format_label(str(prediction["label"]))
        details["confidence"] = round(
            float(prediction["score"]) * 100,
            2,
        )
        top_details.append(details)

    # Low-confidence result: do not generate disease-specific guidance
    if confidence_percent < CONFIDENCE_THRESHOLD:
        return {
            "status": "success",
            "filename": file.filename,
            "analysis_status": "uncertain",
            "message": (
                "The model is not sufficiently confident. "
                "Try a clearer photo and confirm with an agriculture expert."
            ),
            "model": MODEL_NAME,
            "crop": None,
            "disease": None,
            "confidence": confidence_percent,
            "top_predictions": top_details,
            "guidance": None,
            "guidance_mode": "not_generated_uncertain_prediction",
            "recommendation": (
                "Do not choose treatment based on this result alone. "
                "Ask a local agricultural expert to confirm the issue."
            ),
        }

    # Get the highest-scoring prediction
    result_details = format_label(str(top_prediction["label"]))
    crop = result_details["crop"]
    condition = result_details["condition"]

    # Generate Gemini guidance, or use safe fallback
    guidance, gemini_used = await asyncio.to_thread(
        generate_guidance,
        crop,
        condition,
    )

    guidance_mode = "gemini" if gemini_used else "safe_fallback"

    return {
        "status": "success",
        "filename": file.filename,
        "analysis_status": "completed",
        "model": MODEL_NAME,
        "crop": crop,
        "disease": condition,
        "confidence": confidence_percent,
        "top_predictions": top_details,
        "guidance": guidance,
        "guidance_mode": guidance_mode,
        "recommendation": guidance["farmer_advisory"],
    }
