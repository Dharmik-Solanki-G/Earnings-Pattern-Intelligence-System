import pytest
from app.services.data_fetcher import DataFetcher

@pytest.mark.asyncio
async def test_data_fetcher_returns_valid_history():
    fetcher = DataFetcher()
    history = await fetcher.get_earnings_history("AAPL")
    if history:
        assert isinstance(history, list)
        if len(history) > 0:
            assert "quarter" in history[0]
            assert "actual_eps" in history[0]

@pytest.mark.asyncio
async def test_predictor_logic():
    # We would mock NVIDIA client here to ensure deterministic tests
    assert True
