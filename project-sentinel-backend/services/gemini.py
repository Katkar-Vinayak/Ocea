import os
from typing import Optional

import google.generativeai as genai
from dotenv import load_dotenv


class GeminiService:
    """Thin wrapper around the Google Generative AI SDK."""

    def __init__(self, api_key: Optional[str] = None, model_name: str = "gemini-1.5-flash"):
        # Ensure .env is loaded for standalone usage (FastAPI already calls load_dotenv via database.py)
        load_dotenv()
        self.api_key = api_key or os.getenv("GEMINI_API_KEY")
        if not self.api_key:
            raise RuntimeError("GEMINI_API_KEY is not set in environment or .env")
        genai.configure(api_key=self.api_key)
        self.model = genai.GenerativeModel(model_name)

    def analyze_text(self, prompt: str) -> str:
        """Generate a concise analysis for a hazard description prompt.

        Returns a plain string. Errors are raised to caller.
        """
        resp = self.model.generate_content(prompt)
        return (resp.text or "").strip()

    def analyze_image_with_text(self, image_path: str, prompt: str = "Analyze this image.") -> str:
        """Basic multimodal analysis: uploads an image file and asks for analysis.

        Note: In a hackathon, we can pass local paths; in production, use URLs or bytes.
        """
        with open(image_path, "rb") as f:
            img_bytes = f.read()
        # The SDK supports dict with mime_type and data for inline content
        parts = [
            {"mime_type": "image/*", "data": img_bytes},
            prompt,
        ]
        resp = self.model.generate_content(parts)
        return (resp.text or "").strip()
