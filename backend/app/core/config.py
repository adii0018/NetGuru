"""Application configuration loaded from environment variables."""

import json
from functools import lru_cache
from pathlib import Path
from typing import Annotated, Literal

from dotenv import load_dotenv
from pydantic import Field, field_validator, model_validator
from pydantic_settings import BaseSettings, NoDecode, SettingsConfigDict

BACKEND_DIR = Path(__file__).resolve().parent.parent.parent
ENV_FILE_PATH = BACKEND_DIR / ".env"

# Load .env explicitly when present (Render/host environment variables take precedence).
load_dotenv(dotenv_path=ENV_FILE_PATH, override=False)

DEFAULT_DEV_ORIGINS = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
    "http://localhost:5174",
    "http://127.0.0.1:5174",
    "http://localhost:3000",
    "http://127.0.0.1:3000",
]


class Settings(BaseSettings):
    """Centralized application settings."""

    model_config = SettingsConfigDict(
        env_file=str(ENV_FILE_PATH),
        env_file_encoding="utf-8",
        extra="ignore",
        case_sensitive=False,
    )

    app_name: str = Field(default="NetGuru API", description="Public application name.")
    app_version: str = Field(default="1.0.0", description="Semantic API version.")
    api_v1_prefix: str = Field(default="/api/v1", description="Base prefix for v1 routes.")
    environment: Literal["development", "staging", "production"] = Field(
        default="development",
        description="Runtime deployment environment.",
    )
    debug: bool = Field(default=False, description="Enable verbose debug metadata.")
    enable_docs: bool = Field(default=True, description="Expose Swagger UI and ReDoc endpoints.")

    frontend_origin: str | None = Field(
        default=None,
        description="Primary deployed Vercel frontend origin (e.g. https://netguru.vercel.app).",
    )
    cors_origins: Annotated[list[str], NoDecode] = Field(
        default_factory=list,
        description="Comma-separated or JSON list of allowed CORS origins.",
    )

    default_page_size: int = Field(default=20, ge=1, le=100)
    max_page_size: int = Field(default=100, ge=1, le=200)

    # Future Phase 2/3 integration flags (kept inactive in Phase 1).
    contact_persistence_enabled: bool = Field(
        default=False,
        description="True only when a database or email provider is configured.",
    )

    @field_validator("frontend_origin", mode="before")
    @classmethod
    def _clean_frontend_origin(cls, value: str | None) -> str | None:
        if value is None:
            return None
        cleaned = str(value).strip().rstrip("/")
        return cleaned or None

    @field_validator("cors_origins", mode="before")
    @classmethod
    def _parse_cors_origins(cls, value: object) -> list[str]:
        if value is None or value == "":
            return []
        if isinstance(value, str):
            stripped = value.strip()
            if stripped.startswith("["):
                parsed = json.loads(stripped)
                if not isinstance(parsed, list):
                    raise ValueError("CORS_ORIGINS JSON value must be a list.")
                return [str(item).strip().rstrip("/") for item in parsed if str(item).strip()]
            return [item.strip().rstrip("/") for item in stripped.split(",") if item.strip()]
        if isinstance(value, (list, tuple, set)):
            return [str(item).strip().rstrip("/") for item in value if str(item).strip()]
        raise ValueError("Invalid CORS_ORIGINS format.")

    @model_validator(mode="after")
    def _validate_environment_security(self) -> "Settings":
        merged_origins: list[str] = []
        for origin in [*self.cors_origins, *([self.frontend_origin] if self.frontend_origin else [])]:
            if origin not in merged_origins:
                merged_origins.append(origin)

        if self.environment == "production":
            if "*" in merged_origins:
                raise ValueError("Wildcard '*' CORS origin is forbidden in production.")
            if not merged_origins:
                raise ValueError(
                    "Production environment requires FRONTEND_ORIGIN or CORS_ORIGINS to be set."
                )
            for origin in merged_origins:
                if not origin.startswith(("https://", "http://")):
                    raise ValueError(f"Invalid CORS origin '{origin}'. Must include http:// or https://.")
        elif not merged_origins:
            merged_origins = list(DEFAULT_DEV_ORIGINS)

        self.cors_origins = merged_origins
        return self

    @property
    def is_production(self) -> bool:
        """Return True when running in production mode."""
        return self.environment == "production"


@lru_cache
def get_settings() -> Settings:
    """Return cached application settings instance."""
    return Settings()
