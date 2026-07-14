from datetime import datetime

from pydantic import BaseModel, EmailStr


class UserRegister(BaseModel):
    email: EmailStr
    password: str
    display_name: str


class UserLogin(BaseModel):
    email: EmailStr
    password: str


class GoogleLogin(BaseModel):
    id_token: str


class UserResponse(BaseModel):
    id: str
    email: str
    display_name: str
    avatar_url: str | None
    readings_count: int
    is_premium: bool
    created_at: datetime

    class Config:
        from_attributes = True


class UserUpdate(BaseModel):
    display_name: str | None = None


class AuthResponse(BaseModel):
    token: str
    user: UserResponse
