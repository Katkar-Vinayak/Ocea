from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from database import create_db_and_tables
from api.routers import reports
from api.routers import diagnostics

app = FastAPI(title="Project Sentinel API")

# CORS: allow all origins during development to avoid axios "Network Error" from origin mismatch.
# For production, restrict this list to your actual frontend domains.
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.on_event("startup")
def on_startup() -> None:
    """Initialize database tables on application startup."""
    create_db_and_tables()


app.include_router(reports.router)
app.include_router(diagnostics.router)


@app.get("/")
def root():
    return {"status": "Project Sentinel API is running"}
