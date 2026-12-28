"""Schemas for the Health Check module."""

from datetime import datetime
from typing import Literal

from pydantic import BaseModel, Field


class HealthStatus(BaseModel):
    """Application health payload suitable for Render health checks."""

    status: Literal["healthy"] = "healthy"
    app_name: str = Field(description="Configured application name.")
    version: str = Field(description="API version string.")
    environment: str = Field(description="Active runtime environment.")
    timestamp: datetime = Field(description="UTC timestamp of the health check.")
