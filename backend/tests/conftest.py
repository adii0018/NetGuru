"""Shared pytest fixtures for NetGuru API tests."""

import sys
from collections.abc import Iterator
from pathlib import Path

import pytest
from fastapi.testclient import TestClient

# Ensure `backend/` is importable regardless of pytest invocation directory.
BACKEND_ROOT = Path(__file__).resolve().parent.parent
if str(BACKEND_ROOT) not in sys.path:
    sys.path.insert(0, str(BACKEND_ROOT))

from app.core.config import Settings
from app.main import create_app


@pytest.fixture
def test_settings() -> Settings:
    """Provide deterministic development settings for tests."""
    return Settings(
        environment="development",
        frontend_origin="http://localhost:5173",
        cors_origins=["http://localhost:5173"],
        contact_persistence_enabled=False,
    )


@pytest.fixture
def client(test_settings: Settings) -> Iterator[TestClient]:
    """Provide an HTTPX-backed FastAPI TestClient."""
    application = create_app(settings=test_settings)
    with TestClient(application) as test_client:
        yield test_client
