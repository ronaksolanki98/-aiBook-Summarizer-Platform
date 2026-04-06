from fastapi.testclient import TestClient

from src.app import create_app


def test_health_endpoint():
    client = TestClient(create_app())
    response = client.get("/health")
    assert response.status_code == 200
    assert response.json().get("status") == "ok"
