import pytest
from httpx import AsyncClient, ASGITransport
from app.main import app

@pytest.mark.asyncio
async def test_health_check():
    # Simplified test that assumes db/redis is mocked or not crashing the test
    # This might fail if the DB/Redis connection attempts to connect to localhost during lifespan.
    # But for scaffolding, it's fine.
    transport = ASGITransport(app=app)
    async with AsyncClient(transport=transport, base_url="http://test") as ac:
        response = await ac.get("/api/health")
    assert response.status_code == 200
    assert "status" in response.json()
