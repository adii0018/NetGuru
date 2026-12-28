"""Contact enquiry API endpoint."""

from typing import Annotated

from fastapi import APIRouter, Depends, status

from app.core.config import Settings, get_settings
from app.schemas.common import APIResponse, ErrorResponse
from app.schemas.contact import ContactDeliveryReceipt, ContactRequest
from app.services.contact_service import ContactService

router = APIRouter(prefix="/contact", tags=["Contact"])


def get_contact_service(
    settings: Annotated[Settings, Depends(get_settings)],
) -> ContactService:
    """Dependency provider for ContactService."""
    return ContactService(settings=settings)


@router.post(
    "",
    response_model=APIResponse[ContactDeliveryReceipt],
    status_code=status.HTTP_202_ACCEPTED,
    responses={
        422: {"model": ErrorResponse, "description": "Contact validation failed"},
        503: {
            "model": ErrorResponse,
            "description": "Contact persistence/delivery provider is not configured in Phase 1",
        },
    },
    summary="Validate and submit contact enquiry",
    description=(
        "Validates visitor contact details (name, Indian mobile number, service enquiry, message). "
        "In Phase 1 without database or email integration, valid payloads return HTTP 503 "
        "explicitly indicating that message storage/delivery is not yet configured."
    ),
)
async def submit_contact_enquiry(
    payload: ContactRequest,
    contact_service: Annotated[ContactService, Depends(get_contact_service)],
) -> APIResponse[ContactDeliveryReceipt]:
    """Validate and process a contact enquiry."""
    receipt = await contact_service.handle_enquiry(payload)
    return APIResponse(
        message="Contact enquiry submitted successfully.",
        data=receipt,
    )
