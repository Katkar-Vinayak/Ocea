import os
import json
from typing import Any, Dict

import google.generativeai as genai
from fastapi import UploadFile
from dotenv import load_dotenv


# Load environment variables
load_dotenv()

# Configure the Gemini SDK
genai.configure(api_key=os.getenv("GEMINI_API_KEY"))


async def classify_hazard_with_gemini(description: str, image_file: UploadFile) -> Dict[str, Any]:
    """Classify a hazard report using Google Gemini multimodal model.

    Returns a dict with keys like {"category": str, "severity": int} and may include a "raw" field
    with the original response text when parsing was not exact.
    """
    # Default fallback in case of any errors
    default = {"category": "Other", "severity": 5}

    try:
        # Initialize the multimodal model (configurable via env GEMINI_MODEL)
        model_name = os.getenv("GEMINI_MODEL", "gemini-1.5-flash")
        model = genai.GenerativeModel(model_name)

        # Read image file into bytes
        image_bytes = await image_file.read()
        # Part format accepted by SDK; keep simple inline bytes
        image_part = {"mime_type": image_file.content_type or "image/*", "data": image_bytes}

        # Detailed prompt for structured JSON output
        prompt = (
            "You are a hazard analyst. Analyze the provided image together with the user's text description.\n"
            "Choose a category from this list (pick the best fit):\n"
            "- Flooding\n- Fire\n- Structural Damage\n- Traffic Hazard\n- Oil Spill\n- Other\n\n"
            "Guidance: If there is petroleum/oil slick on water (sea, ocean, river, lake), classify as 'Oil Spill'.\n"
            "Estimate a numeric severity from 1 (minor) to 10 (critical).\n\n"
            "Return ONLY a compact JSON object and nothing else, exactly of the form:\n"
            '{"category": "<one of the categories>", "severity": <integer 1..10>}'
        )

        # Generate content with image and description
        response = model.generate_content([prompt, image_part, "User description: " + (description or "")])
        text = (getattr(response, "text", None) or "").strip()

        # Try strict JSON parse first
        try:
            parsed = json.loads(text)
            if isinstance(parsed, dict) and "category" in parsed and "severity" in parsed:
                return parsed
            # Fallback if structure is unexpected
            return {**default, "raw": text}
        except Exception:
            # Attempt to extract a JSON object from free-form text
            start = text.find("{")
            end = text.rfind("}")
            if start != -1 and end != -1 and end > start:
                snippet = text[start : end + 1]
                try:
                    parsed = json.loads(snippet)
                    if isinstance(parsed, dict) and "category" in parsed and "severity" in parsed:
                        return parsed
                except Exception:
                    pass
            return {**default, "raw": text}
    except Exception as e:
        return {**default, "error": str(e)[:200]}
