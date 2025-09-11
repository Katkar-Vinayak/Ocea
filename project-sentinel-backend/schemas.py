from datetime import datetime
from typing import Optional

from sqlmodel import SQLModel


class ReportCreate(SQLModel):
    """Schema for creating a Report via API."""

    latitude: float
    longitude: float
    image_url: Optional[str] = None
    description: Optional[str] = None


class ReportRead(SQLModel):
    """Schema for reading a Report via API responses."""

    id: int
    latitude: float
    longitude: float
    image_url: Optional[str] = None
    description: Optional[str] = None
    category: Optional[str] = None
    severity: Optional[int] = None
    upvotes: int
    gemini_analysis: Optional[str] = None
    created_at: datetime
