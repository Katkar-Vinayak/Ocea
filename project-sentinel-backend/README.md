# Project Sentinel Backend (FastAPI + SQLModel)

## Quick start

1. Create/activate virtualenv (already present at `.venv` in repo root):

```bash
python3 -m venv ../.venv
source ../.venv/bin/activate
```

2. Install dependencies:

```bash
pip install -r requirements.txt
```

3. Run the API:

```bash
uvicorn main:app --reload
```

The API will initialize the database on startup. Default DB is SQLite at `./sentinel.db`.

Optional: set `DATABASE_URL` in a `.env` file (e.g., `postgresql+psycopg://user:pass@host/db`).
