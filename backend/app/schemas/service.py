"""Schemas for the Services module."""

from pydantic import BaseModel, ConfigDict, Field


class ServiceItem(BaseModel):
    """Represents a digital service offered by NetGuru."""

    model_config = ConfigDict(str_strip_whitespace=True)

    id: str = Field(min_length=2, description="Unique service identifier.")
    name: str = Field(min_length=2, description="Display name of the service.")
    category: str = Field(min_length=2, description="Official service category name.")
    category_slug: str = Field(min_length=2, description="URL-safe category slug.")
    description: str = Field(min_length=10, description="Clear description of the service.")
    icon: str = Field(min_length=2, description="Frontend icon identifier (e.g., Lucide icon key).")
    is_active: bool = Field(default=True, description="Whether the service is currently active.")
    display_order: int = Field(ge=1, description="Ascending display order in UI listings.")


class ServiceCategoryItem(BaseModel):
    """Represents a NetGuru service category summary."""

    slug: str = Field(description="URL-safe category slug.")
    name: str = Field(description="Official category display name.")
    description: str = Field(description="Brief summary of services in this category.")
    service_count: int = Field(ge=0, description="Number of active services in this category.")
    display_order: int = Field(ge=1, description="Ascending category display order.")
