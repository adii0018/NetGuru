"""FastAPI application factory and entrypoint for the NetGuru backend."""

from fastapi import FastAPI, Request, Response
from fastapi.middleware.cors import CORSMiddleware

from app.api.v1.router import api_v1_router
from app.core.config import Settings, get_settings
from app.core.exceptions import register_exception_handlers
from app.schemas.common import APIResponse


def create_app(settings: Settings | None = None) -> FastAPI:
    """Create and configure a FastAPI application instance."""
    active_settings = settings or get_settings()

    docs_url = "/docs" if active_settings.enable_docs else None
    redoc_url = "/redoc" if active_settings.enable_docs else None
    openapi_url = "/openapi.json" if active_settings.enable_docs else None

    application = FastAPI(
        title=active_settings.app_name,
        version=active_settings.app_version,
        description=(
            "Production-ready REST API for NetGuru Digital Service Centre — providing "
            "structured digital services, verified official government/university portal links, "
            "verified examination information, and validated contact enquiry endpoints."
        ),
        docs_url=docs_url,
        redoc_url=redoc_url,
        openapi_url=openapi_url,
    )

    if settings is not None:
        application.dependency_overrides[get_settings] = lambda: active_settings

    application.add_middleware(
        CORSMiddleware,
        allow_origins=active_settings.cors_origins,
        allow_credentials=False,
        allow_methods=["GET", "POST", "OPTIONS"],
        allow_headers=["Content-Type", "Accept", "Authorization"],
        max_age=600,
    )

    @application.middleware("http")
    async def add_security_headers(request: Request, call_next) -> Response:
        response = await call_next(request)
        response.headers.setdefault("X-Content-Type-Options", "nosniff")
        response.headers.setdefault("X-Frame-Options", "DENY")
        response.headers.setdefault("Referrer-Policy", "strict-origin-when-cross-origin")
        return response

    register_exception_handlers(application)

    application.include_router(api_v1_router, prefix=active_settings.api_v1_prefix)

    @application.get(
        "/",
        response_model=APIResponse[dict[str, str]],
        tags=["Root"],
        summary="API root",
        description="Provides basic metadata and links to health check and OpenAPI docs.",
    )
    async def root() -> APIResponse[dict[str, str]]:
        return APIResponse(
            message="Welcome to the NetGuru API.",
            data={
                "app_name": active_settings.app_name,
                "version": active_settings.app_version,
                "health_check": f"{active_settings.api_v1_prefix}/health",
                "docs": "/docs" if active_settings.enable_docs else "disabled",
            },
        )

    return application


app = create_app()
