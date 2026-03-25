from pydantic import BaseModel, Field
from typing import List, Optional, Dict, Any
from datetime import datetime, date

class EarningsHistoryItem(BaseModel):
    quarter: str
    report_date: Optional[date] = None
    actual_eps: Optional[float] = None
    estimated_eps: Optional[float] = None
    surprise_pct: Optional[float] = None
    beat: Optional[bool] = None

class HistoricalAccuracy(BaseModel):
    ticker_accuracy: float
    sector_accuracy: float
    model_accuracy: float

class KeyFactor(BaseModel):
    factor: str
    direction: str # "bullish" | "bearish"
    strength: str # "strong" | "moderate" | "weak"

class SignalScores(BaseModel):
    sentiment: float
    revision: float
    insider: float
    momentum: float

class PredictionResponse(BaseModel):
    ticker: str
    company_name: str
    sector: str
    earnings_date: str
    beat_probability: float
    confidence: str # "high" | "medium" | "low"
    confidence_interval: Dict[str, float] # {"lower": 0.65, "upper": 0.88}
    signal_scores: SignalScores
    key_factors: List[KeyFactor]
    reasoning_summary: str
    earnings_history: List[EarningsHistoryItem]
    historical_accuracy: HistoricalAccuracy
    cached: bool
    generated_at: str

class HistoryResponse(BaseModel):
    ticker: str
    history: List[EarningsHistoryItem]

class SectorResponse(BaseModel):
    sector: str
    beat_rate: float
    revenue_consistency: float
    analyst_revision_trend: float
    insider_activity_score: float
    price_momentum_score: float
    peers: List[Dict[str, Any]]
