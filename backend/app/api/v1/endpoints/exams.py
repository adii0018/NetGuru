"""Verified examination information endpoints."""

from typing import Annotated

from fastapi import APIRouter, Depends, Query

from app.core.config import Settings, get_settings
from app.schemas.common import APIResponse, PaginatedResponse
from app.schemas.exam import ExamCategoryItem, ExamItem
from app.services.catalog_service import ExamsCatalog

router = APIRouter(prefix="/exams", tags=["Examinations"])


def get_exams_catalog() -> ExamsCatalog:
    """Dependency provider for ExamsCatalog."""
    return ExamsCatalog()


@router.get(
    "",
    response_model=PaginatedResponse[ExamItem],
    summary="List verified examinations",
    description=(
        "Retrieve verified static information for major entrance and recruitment examinations. "
        "Refer to each entry's official_portal_url for live dates and notifications."
    ),
)
async def list_exams(
    settings: Annotated[Settings, Depends(get_settings)],
    catalog: Annotated[ExamsCatalog, Depends(get_exams_catalog)],
    category: str | None = Query(
        default=None,
        description="Filter by exam category name or slug (e.g. 'engineering-entrance').",
    ),
    conducting_body: str | None = Query(
        default=None,
        max_length=100,
        description="Filter by conducting authority (e.g. 'NTA', 'UPSC', 'SSC').",
    ),
    search: str | None = Query(
        default=None,
        max_length=100,
        description="Search across exam name, short name, conducting body, and description.",
    ),
    page: int = Query(default=1, ge=1, description="1-indexed page number."),
    page_size: int | None = Query(
        default=None,
        ge=1,
        le=100,
        description="Items per page.",
    ),
) -> PaginatedResponse[ExamItem]:
    """Return filtered and paginated examination records."""
    effective_page_size = min(page_size or settings.default_page_size, settings.max_page_size)
    items, meta = catalog.list_exams(
        category=category,
        conducting_body=conducting_body,
        search=search,
        page=page,
        page_size=effective_page_size,
    )
    return PaginatedResponse(
        message="Examinations retrieved successfully.",
        data=items,
        meta=meta,
    )


@router.get(
    "/categories",
    response_model=APIResponse[list[ExamCategoryItem]],
    summary="List examination categories",
    description="Return all examination categories with active examination counts.",
)
async def list_exam_categories(
    catalog: Annotated[ExamsCatalog, Depends(get_exams_catalog)],
) -> APIResponse[list[ExamCategoryItem]]:
    """Return ordered list of examination categories."""
    categories = catalog.list_categories()
    return APIResponse(
        message="Examination categories retrieved successfully.",
        data=categories,
    )
