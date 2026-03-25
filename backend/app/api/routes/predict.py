from fastapi import APIRouter, HTTPException
from app.models.schemas import PredictionResponse
from app.services.predictor import EarningsPredictor
import logging

logger = logging.getLogger(__name__)
router = APIRouter()
predictor = EarningsPredictor()

@router.post("/api/predict/{ticker}", response_model=PredictionResponse)
async def predict_earnings(ticker: str):
    try:
        result = await predictor.predict(ticker)
        return result
    except Exception as e:
        logger.error(f"Prediction API error for {ticker}: {e}")
        raise HTTPException(status_code=500, detail=str(e))
