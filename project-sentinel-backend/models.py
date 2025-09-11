from datetime import datetime
from typing import Optional

from sqlmodel import Field, SQLModel


class Report(SQLModel, table=True):
    """Model for the 'reports' table."""

    __tablename__ = "reports"

    id: Optional[int] = Field(default=None, primary_key=True)
    latitude: float
    longitude: float
    image_url: Optional[str] = None
    description: Optional[str] = None
    category: Optional[str] = None
    severity: Optional[int] = None
    upvotes: int = Field(default=1)
    gemini_analysis: Optional[str] = None
    created_at: datetime = Field(default_factory=datetime.utcnow)


class User(SQLModel, table=True):
    """Model for the 'users' table."""

    __tablename__ = "users"

    id: Optional[int] = Field(default=None, primary_key=True)
    # Ensure uniqueness and index on phone_number
    phone_number: str = Field(index=True, sa_column_kwargs={"unique": True})
    location: Optional[str] = None
