from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    database_url: str = "sqlite+aiosqlite:///./tarotforge.db"
    secret_key: str = "dev-secret-key-change-in-production"
    jwt_algorithm: str = "HS256"
    jwt_expire_minutes: int = 1440

    google_client_id: str = ""
    google_client_secret: str = ""

    replicate_api_token: str = ""

    storage_backend: str = "local"
    s3_bucket: str = ""
    s3_region: str = "us-east-1"

    max_upload_size_mb: int = 5
    demo_max_uses: int = 2
    free_monthly_limit: int = 10

    cors_origins: str = "http://localhost:5173"

    test_account_enabled: bool = True

    class Config:
        env_file = ".env"
        extra = "ignore"


settings = Settings()
