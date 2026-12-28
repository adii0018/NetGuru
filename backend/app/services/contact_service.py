"""Contact enquiry handling service structured for future persistence/delivery."""

from typing import Protocol

from app.core.config import Settings
from app.core.exceptions import IntegrationNotConfiguredError
from app.schemas.contact import ContactDeliveryReceipt, ContactRequest


class ContactDeliveryProvider(Protocol):
    """Protocol for future Supabase persistence or email/WhatsApp notification providers."""

    async def submit(self, payload: ContactRequest) -> ContactDeliveryReceipt:
        """Persist or forward a validated contact enquiry."""


class ContactService:
    """Coordinates contact enquiry validation and delivery integration."""

    def __init__(
        self,
        settings: Settings,
        provider: ContactDeliveryProvider | None = None,
    ) -> None:
        self._settings = settings
        self._provider = provider

    async def handle_enquiry(self, payload: ContactRequest) -> ContactDeliveryReceipt:
        """Process a validated contact enquiry without fabricating delivery."""
        if not self._settings.contact_persistence_enabled or self._provider is None:
            raise IntegrationNotConfiguredError(
                message=(
                    "Your contact enquiry passed validation, but automated message storage "
                    "and delivery are not configured in Phase 1. Please reach NetGuru via "
                    "direct centre contact channels."
                ),
                code="CONTACT_DELIVERY_NOT_CONFIGURED",
                details={
                    "validated": True,
                    "persisted": False,
                    "delivered": False,
                    "normalized_mobile": payload.mobile_number,
                    "service_enquiry": payload.service_enquiry,
                },
            )

        return await self._provider.submit(payload)
