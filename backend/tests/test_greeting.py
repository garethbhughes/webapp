import pytest


@pytest.mark.asyncio
async def test_create_greeting(client):
    response = client.post("/api/greetings", json={"name": "Alice"})
    assert response.status_code == 200

    data = response.json()
    assert data["name"] == "Alice"
    assert data["message"] == "Hello, Alice! Welcome to Webapp."
    assert "id" in data


@pytest.mark.asyncio
async def test_create_greeting_empty_name(client):
    response = client.post("/api/greetings", json={"name": ""})
    assert response.status_code == 422
