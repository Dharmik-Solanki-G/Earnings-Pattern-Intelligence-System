from fastapi import APIRouter, HTTPException
from app.models.schemas import HistoryResponse
from app.services.data_fetcher import DataFetcher
import logging

logger = logging.getLogger(__name__)
router = APIRouter()
fetcher = DataFetcher()

@router.get("/api/history/{ticker}", response_model=HistoryResponse)
async def get_earnings_history(ticker: str, quarters: int = 8):
    try:
        history = await fetcher.get_earnings_history(ticker)
        if not history:
            history = []
        return {"ticker": ticker.upper(), "history": history[:quarters]}
    except Exception as e:
        logger.error(f"History API error for {ticker}: {e}")
        raise HTTPException(status_code=500, detail=str(e))
