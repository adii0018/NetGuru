"""Tests for the Government Portals module endpoints."""

from fastapi.testclient import TestClient


def test_list_portals_returns_verified_official_portals(client: TestClient) -> None:
    response = client.get("/api/v1/portals", params={"page_size": 50})

    assert response.status_code == 200
    body = response.json()
    assert body["success"] is True
    portals = body["data"]
    assert len(portals) >= 10

    urls = {item["official_url"].rstrip("/") for item in portals}
    assert "https://mponline.gov.in" in urls
    assert "https://esb.mp.gov.in" in urls
    assert "https://ssc.gov.in" in urls
    assert "https://www.upsc.gov.in" in urls
    assert "https://nta.ac.in" in urls
    assert "https://www.rrbapply.gov.in" in urls
    assert "https://www.tribal.mp.gov.in/MPTAAS" in urls
    assert "https://www.ibps.in" in urls
    assert all(item["is_verified"] is True for item in portals)


def test_search_and_filter_portals(client: TestClient) -> None:
    response = client.get(
        "/api/v1/portals",
        params={"category": "banking-examinations", "search": "IBPS"},
    )

    assert response.status_code == 200
    body = response.json()
    assert body["success"] is True
    assert len(body["data"]) == 1
    assert body["data"][0]["short_name"] == "IBPS"


def test_list_portal_categories(client: TestClient) -> None:
    response = client.get("/api/v1/portals/categories")

    assert response.status_code == 200
    body = response.json()
    assert body["success"] is True
    assert len(body["data"]) >= 6
    assert all(item["portal_count"] >= 1 for item in body["data"])
