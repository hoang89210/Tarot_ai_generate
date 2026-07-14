import uuid
from io import BytesIO
from pathlib import Path

from fastapi import UploadFile
from PIL import Image

from app.config import settings

UPLOAD_DIR = Path(__file__).resolve().parent.parent.parent / "uploads"
UPLOAD_DIR.mkdir(exist_ok=True)

ALLOWED_TYPES = {"image/jpeg", "image/png", "image/webp"}
MAX_SIZE = settings.max_upload_size_mb * 1024 * 1024


def validate_image(file: UploadFile):
    if file.content_type not in ALLOWED_TYPES:
        raise ValueError(f"Unsupported file type: {file.content_type}. Use jpg, png, or webp.")
    if file.size and file.size > MAX_SIZE:
        raise ValueError(f"File too large. Max {settings.max_upload_size_mb}MB.")


async def save_upload(file: UploadFile) -> str:
    validate_image(file)
    ext = file.filename.rsplit(".", 1)[-1].lower()
    filename = f"{uuid.uuid4()}.{ext}"
    path = UPLOAD_DIR / filename

    contents = await file.read()

    img = Image.open(BytesIO(contents))
    img = img.convert("RGB")
    img.save(path, quality=90)

    return f"/uploads/{filename}"


def delete_upload(url: str):
    filename = url.rsplit("/", 1)[-1]
    path = UPLOAD_DIR / filename
    if path.exists():
        path.unlink()
