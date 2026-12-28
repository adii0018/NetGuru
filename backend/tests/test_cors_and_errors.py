"""Tests for CORS configuration, production guards, and centralized error handling."""

import httpx
import pytest
from fastapi.testclient import TestClient

from app.core.config import Settings
from app.main import create_app


def test_cors_allows_configured_origin_and_blocks_unknown_origin() -> None:
    prod_settings = Settings(
        environment="production",
        frontend_origin="https://netguru.vercel.app",
        cors_origins=["https://netguru.vercel.app"],
    )
    app = create_app(settings=prod_settings)

    with TestClient(app) as client:
        allowed_resp = client.options(
            "/api/v1/services",
            headers={
                "Origin": "https://netguru.vercel.app",
                "Access-Control-Request-Method": "GET",
            },
        )
        assert allowed_resp.status_code == 200
        assert allowed_resp.headers.get("access-control-allow-origin") == "https://netguru.vercel.app"

        blocked_resp = client.options(
            "/api/v1/services",
            headers={
                "Origin": "https://evil.example.com",
                "Access-Control-Request-Method": "GET",
            },
        )
        assert "access-control-allow-origin" not in blocked_resp.headers


def test_production_rejects_wildcard_or_missing_cors_origins() -> None:
    with pytest.raises(ValueError, match="Wildcard"):
        Settings(
            environment="production",
            cors_origins=["*"],
        )

    with pytest.raises(ValueError, match="requires FRONTEND_ORIGIN"):
        Settings(
            environment="production",
            frontend_origin=None,
            cors_origins=[],
        )


def test_invalid_pagination_and_unknown_route_error_format(client: TestClient) -> None:
    bad_page = client.get("/api/v1/services", params={"page": 0, "page_size": 500})
    assert bad_page.status_code == 422
    assert bad_page.json()["success"] is False
    assert bad_page.json()["error"]["code"] == "VALIDATION_ERROR"

    not_found = client.get("/api/v1/does-not-exist")
    assert not_found.status_code == 404
    assert not_found.json()["success"] is False
    assert not_found.json()["error"]["code"] == "NOT_FOUND"

    method_not_allowed = client.delete("/api/v1/health")
    assert method_not_allowed.status_code == 405
    assert method_not_allowed.json()["success"] is False
    assert method_not_allowed.json()["error"]["code"] == "METHOD_NOT_ALLOWED"


def test_async_httpx_client_against_asgi_app() -> None:
    import anyio

    app = create_app()

    async def _run() -> None:
        transport = httpx.ASGITransport(app=app)
        async with httpx.AsyncClient(transport=transport, base_url="http://testserver") as async_client:
            res = await async_client.get("/api/v1/health")
            assert res.status_code == 200
            assert res.json()["data"]["status"] == "healthy"

    anyio.run(_run)
