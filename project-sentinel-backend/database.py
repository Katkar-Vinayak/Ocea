import os
from typing import Generator, Optional, Dict, Any

from dotenv import load_dotenv
from sqlmodel import SQLModel, Session, create_engine
from sqlalchemy import text

# Load environment variables from a .env file if present
load_dotenv()

# Read database URL from environment, default to local SQLite for convenience
DATABASE_URL: str = os.getenv("DATABASE_URL", "sqlite:///./sentinel.db")

# SQLite needs special connect args; others (PostgreSQL/MySQL) don't
_connect_args: Dict[str, Any] = {"check_same_thread": False} if DATABASE_URL.startswith("sqlite") else {}

# Create the SQLAlchemy engine used by SQLModel
engine = create_engine(DATABASE_URL, echo=False, connect_args=_connect_args)


def create_db_and_tables() -> None:
    """Create database tables based on SQLModel metadata."""
    SQLModel.metadata.create_all(engine)
    # Lightweight migration for SQLite: add new columns if they don't exist.
    if DATABASE_URL.startswith("sqlite"):
        try:
            with engine.connect() as conn:
                res = conn.exec_driver_sql("PRAGMA table_info('reports')")
                cols = {row[1] for row in res.fetchall()}  # row[1] is the column name
                if "category" not in cols:
                    conn.exec_driver_sql("ALTER TABLE reports ADD COLUMN category VARCHAR")
                if "severity" not in cols:
                    conn.exec_driver_sql("ALTER TABLE reports ADD COLUMN severity INTEGER")
        except Exception:
            # Best-effort migration; ignore if fails (e.g., fresh DB)
            pass


def get_session() -> Generator[Session, None, None]:
    """FastAPI dependency that provides a database session and ensures cleanup."""
    with Session(engine) as session:
        yield session
