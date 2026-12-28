"""Schemas for the Government Portals module."""

from pydantic import BaseModel, ConfigDict, Field, HttpUrl


class PortalItem(BaseModel):
    """Represents a verified official government or university portal link."""

    model_config = ConfigDict(str_strip_whitespace=True)

    id: str = Field(min_length=2, description="Unique portal identifier.")
    name: str = Field(min_length=2, description="Full official name of the portal.")
    short_name: str = Field(min_length=2, description="Common short name or acronym.")
    category: str = Field(min_length=2, description="Portal category name.")
    category_slug: str = Field(min_length=2, description="URL-safe category slug.")
    official_url: HttpUrl = Field(description="Verified official portal URL.")
    authority: str = Field(min_length=2, description="Governing body or department.")
    description: str = Field(min_length=10, description="Summary of services available on the portal.")
    is_verified: bool = Field(default=True, description="Indicates verified official domain.")
    display_order: int = Field(ge=1, description="Ascending display order.")


class PortalCategoryItem(BaseModel):
    """Represents a portal category with item count."""

    slug: str
    name: str
    portal_count: int = Field(ge=0)
    display_order: int = Field(ge=1)
