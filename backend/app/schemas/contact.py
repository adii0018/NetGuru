"""Schemas for the Contact enquiry module."""

import re

from pydantic import BaseModel, ConfigDict, Field, field_validator

INDIAN_MOBILE_REGEX = re.compile(r"^(?:\+91|91|0)?([6-9]\d{9})$")
NAME_REGEX = re.compile(r"^[A-Za-z][A-Za-z\s.'-]{1,99}$")


class ContactRequest(BaseModel):
    """Validated contact enquiry payload.

    Do not include Aadhaar numbers or sensitive identity document details.
    """

    model_config = ConfigDict(str_strip_whitespace=True)

    name: str = Field(
        min_length=2,
        max_length=100,
        description="Full name of the applicant or visitor.",
        examples=["Aarav Sharma"],
    )
    mobile_number: str = Field(
        min_length=10,
        max_length=15,
        description="Valid 10-digit Indian mobile number (optional +91/0 prefix).",
        examples=["9876543210"],
    )
    service_enquiry: str = Field(
        min_length=2,
        max_length=120,
        description="Service or form category the enquiry relates to.",
        examples=["MP Online Services"],
    )
    message: str = Field(
        min_length=10,
        max_length=1000,
        description="Enquiry message describing assistance needed (avoid sensitive IDs).",
        examples=["Need assistance with MP Domicile certificate application documents."],
    )

    @field_validator("name")
    @classmethod
    def _validate_name(cls, value: str) -> str:
        collapsed = " ".join(value.split())
        if not NAME_REGEX.match(collapsed):
            raise ValueError(
                "Name must be 2-100 characters and contain only letters, spaces, dots, hyphens, or apostrophes."
            )
        return collapsed

    @field_validator("mobile_number")
    @classmethod
    def _validate_indian_mobile(cls, value: str) -> str:
        compact = re.sub(r"[\s-]+", "", value)
        match = INDIAN_MOBILE_REGEX.match(compact)
        if not match:
            raise ValueError(
                "Mobile number must be a valid 10-digit Indian number starting with 6, 7, 8, or 9."
            )
        return match.group(1)

    @field_validator("service_enquiry", "message")
    @classmethod
    def _validate_non_blank_text(cls, value: str) -> str:
        collapsed = " ".join(value.split())
        if not collapsed:
            raise ValueError("Field cannot be empty or whitespace only.")
        return collapsed


class ContactDeliveryReceipt(BaseModel):
    """Future-ready contact delivery receipt when persistence/email is enabled."""

    validated: bool
    persisted: bool
    delivered: bool
    reference_id: str | None = None
    normalized_mobile: str
    service_enquiry: str
