# OceanLens (Project Sentinel)

AI‑assisted hazard reporting: FastAPI backend + React (Vite) frontend. Includes image upload, duplicate detection, upvotes, and optional Google Gemini classification.

## Repository layout

- `project-sentinel-backend/` – FastAPI API (SQLModel/SQLite or Postgres)
- `project-sentinel-frontend/` – React UI (Vite + MUI)

## Prerequisites

- Git
- Python 3.10+ (tested with 3.12)
- Node.js 18+ and npm 9+
- Optional: PostgreSQL 14+ (SQLite is default)
- Optional: Google Gemini API key (for AI classification)

## Quick start (local)

### Backend
1) Create and activate a virtual env in repo root:
```bash
python3 -m venv .venv
source .venv/bin/activate
```
2) Install deps:
```bash
cd project-sentinel-backend
pip install -r requirements.txt
```
3) Configure env:
```bash
cp .env.example .env
# edit .env to add GEMINI_API_KEY (optional) and CORS_ORIGINS (e.g., http://localhost:5173)
```
4) Run API:
```bash
uvicorn main:app --reload
```
API defaults to SQLite DB at `project-sentinel-backend/sentinel.db`.

Diagnostics: `GET /api/diagnostics/gemini` validates Gemini key/model.

### Frontend
1) Install deps:
```bash
cd ../project-sentinel-frontend
npm install
```
2) Configure env:
```bash
cp .env.example .env
# ensure VITE_API_BASE_URL points to backend (e.g., http://127.0.0.1:8000)
```
3) Start dev server:
```bash
npm run dev
```

## Production build
- Frontend: `npm run build` -> outputs to `project-sentinel-frontend/dist/`
- Serve the API behind a reverse proxy (e.g., nginx) and host the dist/ folder with a static server.

## Environment variables
Backend (`project-sentinel-backend/.env`):
- `DATABASE_URL` (optional) – use Postgres via `postgresql+psycopg://user:pass@host:port/db`
- `GEMINI_API_KEY` (optional) – Google AI Studio key
- `GEMINI_MODEL` (optional) – defaults to `gemini-1.5-flash`
- `CORS_ORIGINS` – e.g., `http://localhost:5173`

Frontend (`project-sentinel-frontend/.env`):
- `VITE_API_BASE_URL` – backend base URL, e.g., `http://127.0.0.1:8000`

## Common API endpoints
- Create: POST `/api/reports/` (multipart: latitude, longitude, description?, image?)
- List: GET `/api/reports/`
- Nearby: GET `/api/reports/nearby?lat=..&lon=..`
- Upvote: POST `/api/reports/{id}/upvote`
- Gemini diagnostics: GET `/api/diagnostics/gemini`

## Commit hygiene
- Don’t commit real `.env` or `sentinel.db`. Use the provided `.env.example` instead.
