"""Root-level ASGI compatibility shim for platforms expecting `main:app`."""

from app.main import app, create_app

__all__ = ["app", "create_app"]
