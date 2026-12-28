"""Shared pagination and filtering helpers."""

from collections.abc import Callable
from math import ceil
from typing import TypeVar

from app.schemas.common import PaginationMeta

T = TypeVar("T")


def paginate_items(items: list[T], page: int, page_size: int) -> tuple[list[T], PaginationMeta]:
    """Slice a list of items for the requested page and compute PaginationMeta."""
    total = len(items)
    total_pages = ceil(total / page_size) if total > 0 else 0
    start_idx = (page - 1) * page_size
    end_idx = start_idx + page_size
    sliced = items[start_idx:end_idx]

    meta = PaginationMeta(
        total=total,
        page=page,
        page_size=page_size,
        total_pages=total_pages,
        has_next=page < total_pages,
        has_prev=page > 1 and total_pages > 0,
    )
    return sliced, meta


def matches_category(item_category: str, item_slug: str, query_category: str | None) -> bool:
    """Match an item by either exact category name or category slug (case-insensitive)."""
    if not query_category:
        return True
    normalized = query_category.strip().lower()
    if not normalized:
        return True
    return normalized in {item_category.lower(), item_slug.lower()}


def matches_search(item: T, search: str | None, field_extractor: Callable[[T], tuple[str, ...]]) -> bool:
    """Case-insensitive substring search across selected item text fields."""
    if not search:
        return True
    needle = search.strip().lower()
    if not needle:
        return True
    return any(needle in value.lower() for value in field_extractor(item) if value)
