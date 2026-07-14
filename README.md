# Tarot Forge ✦

Generate personalized tarot cards from your profile photo using AI.

Upload a photo, choose an art style (Classic, Cyberpunk, Watercolor, Anime), and get unique tarot cards with your likeness and traditional meanings.

## Quick Start

### Prerequisites

- Python 3.12+
- Node.js 20+
- PostgreSQL 16+
- [Replicate](https://replicate.com) API token
- (Optional) Google OAuth client ID/secret

### Backend Setup

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate      # Windows
# source .venv/bin/activate  # macOS/Linux

pip install -r requirements.txt

# Copy env and fill in your values
cp .env.example .env
# Edit .env with your DATABASE_URL, REPLICATE_API_TOKEN, etc.

# Run migrations
alembic upgrade head

# Start server
python run.py
```

### Frontend Setup

```bash
cd frontend
npm install
cp .env.example .env

# Start dev server
npm run dev
```

Open http://localhost:5173

### Test Account

A test account is auto-created on backend startup:

- **Email:** `test@tarotforge.app`
- **Password:** `test1234`
- **Status:** Premium (unlimited readings)

Click "Use Test Account" on the login modal.

## Project Structure

```
tarot-app/
├── backend/           # FastAPI Python backend
│   ├── app/
│   │   ├── main.py        # Entry point
│   │   ├── config.py      # Settings
│   │   ├── database.py    # SQLAlchemy async
│   │   ├── models/        # ORM models
│   │   ├── schemas/       # Pydantic schemas
│   │   ├── routers/       # API endpoints
│   │   ├── services/      # Business logic
│   │   ├── prompts/       # Style prompts
│   │   └── data/          # Tarot deck JSON
│   └── uploads/
├── frontend/          # React + Vite + Tailwind
│   └── src/
│       ├── api/           # API client
│       ├── components/    # UI components
│       ├── hooks/         # Custom hooks
│       ├── pages/         # Route pages
│       └── store/         # Zustand auth store
└── README.md
```

## API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| POST | `/auth/register` | Register email/password |
| POST | `/auth/login` | Login |
| POST | `/auth/google` | Google OAuth |
| GET | `/auth/me` | Current user |
| POST | `/upload` | Upload image |
| POST | `/generate` | Generate tarot cards |
| GET | `/generate/{id}` | Get reading |
| GET | `/readings` | List user readings |
| DELETE | `/readings/{id}` | Delete reading |
| GET | `/health` | Health check |

## Tech Stack

- **Backend:** FastAPI, SQLAlchemy (async), PostgreSQL
- **Frontend:** React, TypeScript, Vite, TailwindCSS v4, Zustand
- **AI:** Replicate (SDXL 3.5 img2img)
- **Auth:** JWT, bcrypt, Google OAuth
- **Storage:** Local or S3-compatible

## Environment Variables

See `.env.example` in both `backend/` and `frontend/`.

Key variables:

- `DATABASE_URL` — PostgreSQL async connection string
- `SECRET_KEY` — JWT signing key (generate a random one)
- `REPLICATE_API_TOKEN` — From replicate.com
- `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` — For Google OAuth
- `CORS_ORIGINS` — Frontend URL(s) for CORS
