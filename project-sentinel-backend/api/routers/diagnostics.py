import os
from fastapi import APIRouter
import google.generativeai as genai

router = APIRouter(prefix="/api/diagnostics", tags=["diagnostics"])


@router.get("/gemini")
def gemini_health():
    model_name = os.getenv("GEMINI_MODEL", "gemini-1.5-flash")
    has_key = bool(os.getenv("GEMINI_API_KEY"))
    if not has_key:
        return {"ok": False, "model": model_name, "has_key": False, "error": "GEMINI_API_KEY not set"}
    try:
        genai.configure(api_key=os.getenv("GEMINI_API_KEY"))
        model = genai.GenerativeModel(model_name)
        # Text-only ping; no image required
        resp = model.generate_content("Health check: reply with OK")
        text = (getattr(resp, "text", "") or "").strip()
        ok = bool(text)
        return {"ok": ok, "model": model_name, "has_key": True, "reply": text[:200]}
    except Exception as e:
        return {"ok": False, "model": model_name, "has_key": True, "error": str(e)[:300]}
