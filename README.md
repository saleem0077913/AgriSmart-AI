# AgriSmart AI Backend

## Step 1: Create virtual environment

Windows:

```powershell
python -m venv .venv
.venv\Scripts\activate
```

## Step 2: Install packages

```powershell
pip install -r requirements.txt
```

## Step 3: Start API

```powershell
uvicorn app.main:app --reload
```

Open:

- API: http://127.0.0.1:8000
- API docs: http://127.0.0.1:8000/docs
- Health: http://127.0.0.1:8000/api/health
- Crops: http://127.0.0.1:8000/api/crops/

## Current endpoints

GET    /api/health
GET    /api/crops/
GET    /api/crops/{crop_id}
POST   /api/crops/
DELETE /api/crops/{crop_id}

The crop data is temporary in memory. The next project step will add a real database.
