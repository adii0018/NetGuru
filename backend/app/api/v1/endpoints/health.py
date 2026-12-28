"""Health check endpoint suitable for Render monitoring."""

from datetime import UTC, datetime
from typing import Annotated

from fastapi import APIRouter, Depends

from app.core.config import Settings, get_settings
from app.schemas.common import APIResponse
from app.schemas.health import HealthStatus

router = APIRouter(tags=["Health"])


@router.get(
    "/health",
    response_model=APIResponse[HealthStatus],
    summary="Health check",
    description="Returns service health, application name, API version, and UTC timestamp.",
)
async def health_check(
    settings: Annotated[Settings, Depends(get_settings)],
) -> APIResponse[HealthStatus]:
    """Return backend health status for Render and uptime monitors."""
    payload = HealthStatus(
        status="healthy",
        app_name=settings.app_name,
        version=settings.app_version,
        environment=settings.environment,
        timestamp=datetime.now(UTC),
    )
    return APIResponse(message="NetGuru backend is healthy.", data=payload)
