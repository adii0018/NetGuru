"""Schemas for the Examination module."""

from typing import Literal

from pydantic import BaseModel, ConfigDict, Field, HttpUrl


class ExamItem(BaseModel):
    """Represents verified static metadata for an examination category/stream.

    Note: Dynamic deadlines, exam dates, and notifications are intentionally omitted
    in Phase 1 so unverified or stale schedule data is never fabricated.
    """

    model_config = ConfigDict(str_strip_whitespace=True)

    id: str = Field(min_length=2, description="Unique examination identifier.")
    name: str = Field(min_length=2, description="Official examination name.")
    short_name: str = Field(min_length=2, description="Short acronym or common title.")
    category: str = Field(min_length=2, description="Examination category name.")
    category_slug: str = Field(min_length=2, description="URL-safe category slug.")
    conducting_body: str = Field(min_length=2, description="Official conducting authority.")
    level: Literal["National", "State"] = Field(description="Examination scope level.")
    description: str = Field(min_length=10, description="Verified overview of the examination.")
    official_portal_url: HttpUrl = Field(description="Verified official portal URL for schedules.")
    schedule_note: str = Field(
        min_length=10,
        description="Guidance directing applicants to check the official portal for live dates.",
    )
    is_active: bool = Field(default=True)
    display_order: int = Field(ge=1)


class ExamCategoryItem(BaseModel):
    """Represents an examination category with count."""

    slug: str
    name: str
    exam_count: int = Field(ge=0)
    display_order: int = Field(ge=1)
