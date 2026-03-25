from fastapi import APIRouter, HTTPException
from app.models.schemas import SectorResponse
import logging

logger = logging.getLogger(__name__)
router = APIRouter()

@router.get("/api/sector/{sector}", response_model=SectorResponse)
async def get_sector_comparison(sector: str):
    try:
        return {
            "sector": sector,
            "beat_rate": 0.72,
            "revenue_consistency": 0.85,
            "analyst_revision_trend": 0.60,
            "insider_activity_score": 0.40,
            "price_momentum_score": 0.55,
            "peers": []
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
