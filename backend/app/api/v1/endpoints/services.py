"""Services endpoints for NetGuru digital services."""

from typing import Annotated

from fastapi import APIRouter, Depends, Query

from app.core.config import Settings, get_settings
from app.schemas.common import APIResponse, ErrorResponse, PaginatedResponse
from app.schemas.service import ServiceCategoryItem, ServiceItem
from app.services.catalog_service import ServicesCatalog

router = APIRouter(prefix="/services", tags=["Services"])


def get_services_catalog() -> ServicesCatalog:
    """Dependency provider for ServicesCatalog."""
    return ServicesCatalog()


@router.get(
    "",
    response_model=PaginatedResponse[ServiceItem],
    summary="List digital services",
    description="Retrieve paginated NetGuru services with optional category, search, and active filters.",
)
async def list_services(
    settings: Annotated[Settings, Depends(get_settings)],
    catalog: Annotated[ServicesCatalog, Depends(get_services_catalog)],
    category: str | None = Query(
        default=None,
        description="Filter by category name or slug (e.g. 'mp-online-services').",
    ),
    search: str | None = Query(
        default=None,
        max_length=100,
        description="Case-insensitive keyword search across service name, description, and category.",
    ),
    active_only: bool = Query(
        default=True,
        description="When true, return only active services.",
    ),
    page: int = Query(default=1, ge=1, description="1-indexed page number."),
    page_size: int | None = Query(
        default=None,
        ge=1,
        le=100,
        description="Items per page (defaults to server configuration).",
    ),
) -> PaginatedResponse[ServiceItem]:
    """Return filtered and paginated services."""
    effective_page_size = min(page_size or settings.default_page_size, settings.max_page_size)
    items, meta = catalog.list_services(
        category=category,
        search=search,
        active_only=active_only,
        page=page,
        page_size=effective_page_size,
    )
    return PaginatedResponse(
        message="Services retrieved successfully.",
        data=items,
        meta=meta,
    )


@router.get(
    "/categories",
    response_model=APIResponse[list[ServiceCategoryItem]],
    summary="List service categories",
    description="Return all NetGuru service categories with descriptions and active service counts.",
)
async def list_service_categories(
    catalog: Annotated[ServicesCatalog, Depends(get_services_catalog)],
) -> APIResponse[list[ServiceCategoryItem]]:
    """Return ordered list of all service categories."""
    categories = catalog.list_categories()
    return APIResponse(
        message="Service categories retrieved successfully.",
        data=categories,
    )


@router.get(
    "/{service_id}",
    response_model=APIResponse[ServiceItem],
    responses={404: {"model": ErrorResponse, "description": "Service not found"}},
    summary="Get service details",
    description="Retrieve a single NetGuru service by its unique identifier.",
)
async def get_service(
    service_id: str,
    catalog: Annotated[ServicesCatalog, Depends(get_services_catalog)],
) -> APIResponse[ServiceItem]:
    """Return details for a specific service ID."""
    service = catalog.get_service_by_id(service_id)
    return APIResponse(
        message="Service retrieved successfully.",
        data=service,
    )
