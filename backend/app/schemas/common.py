"""Shared Pydantic v2 response envelopes and pagination schemas."""

from typing import Any, Generic, TypeVar

from pydantic import BaseModel, Field

T = TypeVar("T")


class PaginationMeta(BaseModel):
    """Pagination metadata returned with list endpoints."""

    total: int = Field(ge=0, description="Total matching items before pagination.")
    page: int = Field(ge=1, description="Current 1-indexed page number.")
    page_size: int = Field(ge=1, description="Maximum items per page.")
    total_pages: int = Field(ge=0, description="Total number of pages.")
    has_next: bool = Field(description="Whether a next page exists.")
    has_prev: bool = Field(description="Whether a previous page exists.")


class APIResponse(BaseModel, Generic[T]):
    """Standard single-item or object API response envelope."""

    success: bool = True
    message: str
    data: T


class PaginatedResponse(BaseModel, Generic[T]):
    """Standard paginated list API response envelope."""

    success: bool = True
    message: str
    data: list[T]
    meta: PaginationMeta


class ErrorDetail(BaseModel):
    """Structured error body inside ErrorResponse."""

    code: str
    message: str
    details: Any = None


class ErrorResponse(BaseModel):
    """Standard error response envelope."""

    success: bool = False
    error: ErrorDetail
