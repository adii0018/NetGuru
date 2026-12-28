"""Tests for the Contact enquiry validation and honest Phase 1 behavior."""

from fastapi.testclient import TestClient


def test_contact_valid_payload_returns_honest_503_when_unconfigured(client: TestClient) -> None:
    payload = {
        "name": "Aarav Sharma",
        "mobile_number": "+91 98765-43210",
        "service_enquiry": "MP Online Services",
        "message": "Please guide me on the documents needed for MP domicile certificate.",
    }

    response = client.post("/api/v1/contact", json=payload)

    assert response.status_code == 503
    body = response.json()
    assert body["success"] is False
    assert body["error"]["code"] == "CONTACT_DELIVERY_NOT_CONFIGURED"
    assert body["error"]["details"]["validated"] is True
    assert body["error"]["details"]["persisted"] is False
    assert body["error"]["details"]["delivered"] is False
    assert body["error"]["details"]["normalized_mobile"] == "9876543210"


def test_contact_invalid_mobile_number_returns_422(client: TestClient) -> None:
    payload = {
        "name": "Aarav Sharma",
        "mobile_number": "12345",
        "service_enquiry": "College Admissions",
        "message": "Need help with MP e-Pravesh registration process.",
    }

    response = client.post("/api/v1/contact", json=payload)

    assert response.status_code == 422
    body = response.json()
    assert body["success"] is False
    assert body["error"]["code"] == "VALIDATION_ERROR"
    fields = {err["field"] for err in body["error"]["details"]}
    assert "body.mobile_number" in fields


def test_contact_short_message_and_invalid_name_return_422(client: TestClient) -> None:
    payload = {
        "name": "1",
        "mobile_number": "9876543210",
        "service_enquiry": "   ",
        "message": "short",
    }

    response = client.post("/api/v1/contact", json=payload)

    assert response.status_code == 422
    body = response.json()
    assert body["success"] is False
    assert body["error"]["code"] == "VALIDATION_ERROR"
    fields = {err["field"] for err in body["error"]["details"]}
    assert "body.name" in fields
    assert "body.service_enquiry" in fields
    assert "body.message" in fields
