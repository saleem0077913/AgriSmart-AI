
import os
from pathlib import Path

from dotenv import load_dotenv
from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from google import genai


# Load Gemini API key
PROJECT_ROOT = Path(__file__).resolve().parents[1]
ENV_FILE = PROJECT_ROOT / ".env"
load_dotenv(dotenv_path=ENV_FILE, override=True)


router = APIRouter()

GEMINI_MODEL = "gemini-3.8-flash"


class ChatRequest(BaseModel):
    message: str


def generate_chat_reply(message: str) -> str:
    api_key = os.getenv("GEMINI_API_KEY", "").strip()

    if not api_key:
        raise ValueError("Gemini API key is missing.")

    client = None

    try:
        client = genai.Client(api_key=api_key)

        prompt = f"""
You are AgriSmart AI, a helpful agriculture assistant.

Help farmers with questions about:
- Crops and crop growth
- Soil and soil health
- Irrigation and water management
- Fertilizers and plant nutrition
- Plant diseases and symptoms
- General farming practices

LANGUAGE RULES (VERY IMPORTANT):
- Always reply in the SAME language used by the farmer.
- If the farmer writes in English, reply in English.
- If the farmer writes in Roman Urdu, reply in Roman Urdu.
- If the farmer writes in Urdu script, reply in Urdu script.
- If the farmer writes in Punjabi, reply in Punjabi.
- Support other languages too, whenever possible.
- Match the farmer's writing style and script.
- Do not translate the question into English in your answer.
- If the farmer mixes languages, respond naturally using the same language mix.
- Keep the language simple and easy to understand.

AGRICULTURE RULES:
- Give practical answers suitable for farmers.
- Never pretend that an uncertain diagnosis is confirmed.
- Never invent facts or research sources.
- Do not provide pesticide names, chemical mixing instructions,
  or unsafe chemical dosage recommendations.
- Recommend consulting a local agriculture expert when necessary.
- If important details are missing, ask the farmer for them.

Farmer's question:
{message}
"""

        response = client.models.generate_content(
            model=GEMINI_MODEL,
            contents=prompt
        )

        reply = (response.text or "").strip()

        if not reply:
            raise ValueError("Gemini returned an empty response.")

        return reply

    finally:
        if client is not None:
            try:
                client.close()
            except Exception:
                pass


@router.post("/")
def chat(request: ChatRequest):
    message = request.message.strip()

    if not message:
        raise HTTPException(
            status_code=400,
            detail="Please enter a question."
        )

    if len(message) > 4000:
        raise HTTPException(
            status_code=400,
            detail="Your question is too long. Maximum 4000 characters."
        )

    try:
        reply = generate_chat_reply(message)

        return {
            "status": "success",
            "reply": reply
        }

    except Exception as error:
        print(
            "Gemini chat error:",
            type(error).__name__,
            str(error)
        )

        raise HTTPException(
            status_code=503,
            detail="AI assistant is temporarily unavailable. Please try again."
        )
