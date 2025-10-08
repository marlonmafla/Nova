from pydantic_settings import BaseSettings
from pydantic import Field, EmailStr
from typing import List

class Settings(BaseSettings):
    # App Settings
    APP_NAME: str = Field(..., env="APP_NAME")
    DEBUG: bool = Field(..., env="DEBUG")
    
    # MongoDB Settings
    MONGODB_URL: str = Field(..., env="MONGODB_URL")
    DB_NAME: str = Field(..., env="DB_NAME")
    
    # JWT Settings
    SECRET_KEY: str = Field(..., env="SECRET_KEY")
    ALGORITHM: str = Field(..., env="ALGORITHM")
    ACCESS_TOKEN_EXPIRE_MINUTES: int = Field(..., env="ACCESS_TOKEN_EXPIRE_MINUTES")
    
    # CORS
    # En desarrollo, permitir localhost:3001/3002 por defecto si no hay .env
    ALLOWED_ORIGINS: List[str] = Field(
        default=[
            "http://localhost:3001",
            "http://localhost:3002",
            "http://localhost:3003",
            "http://127.0.0.1:3001",
            "http://127.0.0.1:3002",
            "http://127.0.0.1:3003",
        ],
        env="ALLOWED_ORIGINS",
    )
    
    # Email Settings
    MAIL_USERNAME: str = Field(..., env="MAIL_USERNAME")
    MAIL_PASSWORD: str = Field(..., env="MAIL_PASSWORD")
    MAIL_FROM: EmailStr = Field(..., env="MAIL_FROM")
    MAIL_PORT: int = Field(..., env="MAIL_PORT")
    MAIL_SERVER: str = Field(..., env="MAIL_SERVER")
    MAIL_TLS: bool = Field(..., env="MAIL_TLS")
    MAIL_SSL: bool = Field(..., env="MAIL_SSL")
    USE_CREDENTIALS: bool = Field(..., env="USE_CREDENTIALS")
    VALIDATE_CERTS: bool = Field(..., env="VALIDATE_CERTS")
    
    # Resend Email Service (opcional)
    RESEND_API_KEY: str | None = Field(default=None, env="RESEND_API_KEY")
    RESEND_FROM_EMAIL: EmailStr | None = Field(default=None, env="RESEND_FROM_EMAIL")
    
    # Cloudinary Settings
    CLOUDINARY_CLOUD_NAME: str = Field(..., env="CLOUDINARY_CLOUD_NAME")
    CLOUDINARY_API_KEY: str = Field(..., env="CLOUDINARY_API_KEY")
    CLOUDINARY_API_SECRET: str = Field(..., env="CLOUDINARY_API_SECRET")
    
    # Optional SQLAlchemy connection for legacy auth flows
    # Provide sane default to enable Auth features if .env not set
    DATABASE_URL: str | None = Field(default="sqlite+aiosqlite:///sqlite_db/fashion_lab.db", env="DATABASE_URL")
    
    class Config:
        env_file = ".env"
        case_sensitive = True

settings = Settings()