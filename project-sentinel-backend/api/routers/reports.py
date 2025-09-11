import os
from fastapi import APIRouter, Depends, Form, File, UploadFile, status, HTTPException
import json
from math import cos, radians
from sqlmodel import Session, select

from database import get_session
from models import Report
from schemas import ReportRead
from core.gemini_service import classify_hazard_with_gemini

router = APIRouter(prefix="/api/reports", tags=["reports"])


@router.post("/", response_model=ReportRead, status_code=status.HTTP_201_CREATED)
async def create_report(
    latitude: float = Form(...),
    longitude: float = Form(...),
    description: str | None = Form(None),
    image: UploadFile = File(...),
    session: Session = Depends(get_session),
):
    # For hackathon: just use the uploaded filename as the stored image reference.
    image_url = image.filename if image and image.filename else None

    # Run Gemini classification first to get category and severity.
    # After the service reads the image file, reset the stream so it can be reused later.
    category = None
    severity = None
    classification_debug = None
    try:
        # Only call Gemini when an API key is configured and a file is provided
        if os.getenv("GEMINI_API_KEY") and image and image.filename:
            classification = await classify_hazard_with_gemini(description=description or "", image_file=image)
        else:
            classification = {"category": None, "severity": None}
        try:
            await image.seek(0)
        except Exception:
            pass
        if isinstance(classification, dict):
            # Keep a short debug snapshot to help diagnose issues in UI
            try:
                # Keep category, severity and a short error/raw if present
                dbg = {k: classification.get(k) for k in ("category", "severity", "error", "raw") if k in classification}
                if isinstance(dbg.get("raw"), str) and len(dbg["raw"]) > 300:
                    dbg["raw"] = dbg["raw"][:300] + "…"
                classification_debug = json.dumps(dbg)
            except Exception:
                classification_debug = None
            category = classification.get("category")
            sev = classification.get("severity")
            if isinstance(sev, str):
                try:
                    severity = int(sev)
                except ValueError:
                    severity = None
            elif isinstance(sev, (int, float)):
                severity = int(sev)

            # Heuristic fallback: if description strongly suggests oil on water, prefer 'Oil Spill'
            if (not category) or (isinstance(category, str) and category.strip().lower() in {"other", "unknown"}):
                desc = (description or "").lower()
                if "oil" in desc and any(w in desc for w in ["water", "sea", "ocean", "river", "lake", "harbor", "harbour"]):
                    category = "Oil Spill"
                    if severity is None:
                        severity = 6
    except Exception:
        try:
            await image.seek(0)
        except Exception:
            pass

    new_report = Report(
        latitude=latitude,
        longitude=longitude,
        description=description,
        image_url=image_url,
        category=category,
        severity=severity,
    gemini_analysis=classification_debug,
    )
    session.add(new_report)
    session.commit()
    session.refresh(new_report)
    # Optionally enrich with Gemini analysis when enabled via env flag
    if os.getenv("GEMINI_ENABLED", "false").lower() == "true":
        try:
            from services.gemini import GeminiService

            svc = GeminiService()
            prompt = (
                "You are a hazard triage assistant. Given a brief description and coordinates, "
                "summarize the hazard in 1-2 sentences and suggest a priority (Low/Med/High).\n\n"
                f"Description: {description or 'N/A'}\n"
                f"Location: lat={latitude}, lon={longitude}"
            )
            analysis = svc.analyze_text(prompt)
            if analysis:
                new_report.gemini_analysis = analysis[:2000]
                session.add(new_report)
                session.commit()
                session.refresh(new_report)
        except Exception:
            # Fail open: if AI enrichment fails, still return the original created report
            pass
    return new_report


@router.get("/", response_model=list[ReportRead])
async def get_reports(session: Session = Depends(get_session)):
    results = session.exec(select(Report)).all()
    return results


@router.get("/nearby", response_model=list[ReportRead])
async def check_nearby_reports(
    lat: float,
    lon: float,
    session: Session = Depends(get_session),
):
    """Find reports within ~500m radius using a bounding box approximation.

    1 degree latitude ~ 111km; so 500m ~ 0.0045 degrees. Longitude scales with cos(latitude).
    """
    # ~500 meters in degrees
    delta_lat = 500.0 / 111_000.0  # ~0.0045
    # avoid cos(90 deg) blow-up; clamp cos value
    cos_lat = max(0.1, abs(cos(radians(lat))))
    delta_lon = 500.0 / (111_000.0 * cos_lat)

    min_lat = lat - delta_lat
    max_lat = lat + delta_lat
    min_lon = lon - delta_lon
    max_lon = lon + delta_lon

    stmt = select(Report).where(
        Report.latitude.between(min_lat, max_lat),
        Report.longitude.between(min_lon, max_lon),
    )
    results = session.exec(stmt).all()
    return results


@router.post("/{report_id}/upvote", response_model=ReportRead)
async def upvote_report(report_id: int, session: Session = Depends(get_session)):
    report = session.get(Report, report_id)
    if not report:
        raise HTTPException(status_code=404, detail="Report not found")
    report.upvotes += 1
    session.add(report)
    session.commit()
    session.refresh(report)
    return report


@router.get("/diagnostics/gemini")
async def gemini_diagnostics():
    """Lightweight check to confirm Gemini API key and connectivity work."""
    from dotenv import load_dotenv
    import google.generativeai as genai

    load_dotenv()
    model_name = os.getenv("GEMINI_MODEL", "gemini-1.5-flash")
    key = os.getenv("GEMINI_API_KEY")
    if not key:
        return {"ok": False, "reason": "missing_key"}
    try:
        genai.configure(api_key=key)
        model = genai.GenerativeModel(model_name)
        resp = model.generate_content("diagnostic ping")
        text = (getattr(resp, "text", "") or "").strip()
        return {"ok": True, "model": model_name, "sample": text[:60]}
    except Exception as e:
        return {"ok": False, "error": str(e)[:250], "model": model_name}
