import httpx
from fastapi import HTTPException, status

from app.config import settings
from app.utils.security import hash_password, verify_password, create_jwt


async def verify_google_token(id_token: str) -> dict:
    async with httpx.AsyncClient() as client:
        resp = await client.get(
            "https://oauth2.googleapis.com/tokeninfo",
            params={"id_token": id_token},
        )
        if resp.status_code != 200:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid Google token",
            )
        data = resp.json()
        if data.get("aud") != settings.google_client_id:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Token audience mismatch",
            )
        return {
            "email": data["email"],
            "name": data.get("name", data["email"].split("@")[0]),
            "google_id": data["sub"],
        }


def create_auth_response(user) -> dict:
    token = create_jwt(str(user.id))
    return {
        "token": token,
        "user": {
            "id": user.id,
            "email": user.email,
            "display_name": user.display_name,
            "avatar_url": user.avatar_url,
            "readings_count": user.readings_count,
            "is_premium": user.is_premium,
            "created_at": user.created_at,
        },
    }
