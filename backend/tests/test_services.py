"""Tests for the Services module endpoints."""

from fastapi.testclient import TestClient

EXPECTED_SERVICE_CATEGORIES = {
    "MP Online Services",
    "Government Job Forms",
    "Entrance Examination Forms",
    "College Admissions",
    "Scholarship Services",
    "University Registrations",
    "Other Digital Services",
}


def test_list_service_categories_includes_all_seven_categories(client: TestClient) -> None:
    response = client.get("/api/v1/services/categories")

    assert response.status_code == 200
    body = response.json()
    assert body["success"] is True
    names = {item["name"] for item in body["data"]}
    assert names == EXPECTED_SERVICE_CATEGORIES
    assert all(item["service_count"] >= 1 for item in body["data"])


def test_list_services_with_pagination(client: TestClient) -> None:
    response = client.get("/api/v1/services", params={"page": 1, "page_size": 5})

    assert response.status_code == 200
    body = response.json()
    assert body["success"] is True
    assert len(body["data"]) == 5
    assert body["meta"]["page"] == 1
    assert body["meta"]["page_size"] == 5
    assert body["meta"]["total"] >= 7
    assert body["meta"]["has_next"] is True
    assert body["meta"]["has_prev"] is False


def test_filter_services_by_category_slug_and_search(client: TestClient) -> None:
    response = client.get(
        "/api/v1/services",
        params={"category": "mp-online-services", "search": "domicile"},
    )

    assert response.status_code == 200
    body = response.json()
    assert body["success"] is True
    assert len(body["data"]) == 1
    assert body["data"][0]["id"] == "srv-mp-domicile-income"
    assert body["data"][0]["category"] == "MP Online Services"


def test_get_service_by_id_success(client: TestClient) -> None:
    response = client.get("/api/v1/services/srv-mp-domicile-income")

    assert response.status_code == 200
    body = response.json()
    assert body["success"] is True
    assert body["data"]["id"] == "srv-mp-domicile-income"
    assert body["data"]["is_active"] is True
    assert "display_order" in body["data"]
    assert "icon" in body["data"]


def test_get_service_by_id_not_found(client: TestClient) -> None:
    response = client.get("/api/v1/services/non-existent-service")

    assert response.status_code == 404
    body = response.json()
    assert body["success"] is False
    assert body["error"]["code"] == "NOT_FOUND"
