import os
from contextlib import asynccontextmanager
from pathlib import Path

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from sqlalchemy import select

from app.config import settings
from app.database import Base, async_session, engine
from app.models.user import User
from app.routers import auth, generate, readings, upload
from app.utils.security import hash_password


@asynccontextmanager
async def lifespan(app: FastAPI):
    os.environ["REPLICATE_API_TOKEN"] = settings.replicate_api_token

    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)

    if settings.test_account_enabled:
        async with async_session() as db:
            result = await db.execute(
                select(User).where(User.email == "test@tarotforge.app")
            )
            if not result.scalar_one_or_none():
                test_user = User(
                    email="test@tarotforge.app",
                    password_hash=hash_password("test1234"),
                    display_name="Test User",
                    is_premium=True,
                )
                db.add(test_user)
                await db.commit()
                print("Test account created: test@tarotforge.app / test1234")
    yield


app = FastAPI(
    title="Tarot Forge API",
    version="1.0.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins.split(","),
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

uploads_dir = Path(__file__).resolve().parent.parent / "uploads"
uploads_dir.mkdir(exist_ok=True)
app.mount("/uploads", StaticFiles(directory=str(uploads_dir)), name="uploads")

app.include_router(auth.router)
app.include_router(upload.router)
app.include_router(generate.router)
app.include_router(readings.router)


@app.get("/health")
async def health():
    return {"status": "ok", "version": "1.0.0"}
