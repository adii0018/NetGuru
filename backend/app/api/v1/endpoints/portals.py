"""Verified government and university portals endpoints."""

from typing import Annotated

from fastapi import APIRouter, Depends, Query

from app.core.config import Settings, get_settings
from app.schemas.common import APIResponse, PaginatedResponse
from app.schemas.portal import PortalCategoryItem, PortalItem
from app.services.catalog_service import PortalsCatalog

router = APIRouter(prefix="/portals", tags=["Government Portals"])


def get_portals_catalog() -> PortalsCatalog:
    """Dependency provider for PortalsCatalog."""
    return PortalsCatalog()


@router.get(
    "",
    response_model=PaginatedResponse[PortalItem],
    summary="List verified official portals",
    description="Retrieve verified government, recruitment, entrance, and university portal links.",
)
async def list_portals(
    settings: Annotated[Settings, Depends(get_settings)],
    catalog: Annotated[PortalsCatalog, Depends(get_portals_catalog)],
    category: str | None = Query(
        default=None,
        description="Filter by portal category name or slug.",
    ),
    search: str | None = Query(
        default=None,
        max_length=100,
        description="Search across portal name, short name, authority, description, or URL.",
    ),
    page: int = Query(default=1, ge=1, description="1-indexed page number."),
    page_size: int | None = Query(
        default=None,
        ge=1,
        le=100,
        description="Items per page.",
    ),
) -> PaginatedResponse[PortalItem]:
    """Return filtered and paginated official portals."""
    effective_page_size = min(page_size or settings.default_page_size, settings.max_page_size)
    items, meta = catalog.list_portals(
        category=category,
        search=search,
        page=page,
        page_size=effective_page_size,
    )
    return PaginatedResponse(
        message="Official portals retrieved successfully.",
        data=items,
        meta=meta,
    )


@router.get(
    "/categories",
    response_model=APIResponse[list[PortalCategoryItem]],
    summary="List portal categories",
    description="Return portal categories along with the number of verified links in each.",
)
async def list_portal_categories(
    catalog: Annotated[PortalsCatalog, Depends(get_portals_catalog)],
) -> APIResponse[list[PortalCategoryItem]]:
    """Return ordered list of portal categories."""
    categories = catalog.list_categories()
    return APIResponse(
        message="Portal categories retrieved successfully.",
        data=categories,
    )
