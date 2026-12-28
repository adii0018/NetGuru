"""Tests for the Examination module endpoints."""

from fastapi.testclient import TestClient

EXPECTED_EXAM_CATEGORIES = {
    "Engineering Entrance",
    "Medical Entrance",
    "Government Recruitment",
    "Banking",
    "University Entrance",
}


def test_list_exam_categories_includes_all_five_categories(client: TestClient) -> None:
    response = client.get("/api/v1/exams/categories")

    assert response.status_code == 200
    body = response.json()
    assert body["success"] is True
    names = {item["name"] for item in body["data"]}
    assert names == EXPECTED_EXAM_CATEGORIES
    assert all(item["exam_count"] >= 1 for item in body["data"])


def test_list_exams_filters_by_category_and_conducting_body(client: TestClient) -> None:
    response = client.get(
        "/api/v1/exams",
        params={"category": "engineering-entrance", "conducting_body": "NTA"},
    )

    assert response.status_code == 200
    body = response.json()
    assert body["success"] is True
    assert len(body["data"]) == 1
    exam = body["data"][0]
    assert exam["short_name"] == "JEE Main"
    assert "application_deadline" not in exam
    assert "exam_date" not in exam


def test_search_exams_by_keyword(client: TestClient) -> None:
    response = client.get("/api/v1/exams", params={"search": "CUET"})

    assert response.status_code == 200
    body = response.json()
    assert body["success"] is True
    assert len(body["data"]) == 1
    assert body["data"][0]["category"] == "University Entrance"
