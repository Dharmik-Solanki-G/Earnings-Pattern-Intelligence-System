from sqlalchemy import Column, Integer, String, BigInteger, DECIMAL, Date, Boolean, JSON, TIMESTAMP, func
from app.database import Base

class Company(Base):
    __tablename__ = "companies"
    
    id = Column(Integer, primary_key=True, index=True)
    ticker = Column(String(10), unique=True, index=True, nullable=False)
    company_name = Column(String(255), nullable=False)
    sector = Column(String(100))
    industry = Column(String(100))
    market_cap = Column(BigInteger)
    created_at = Column(TIMESTAMP(timezone=True), server_default=func.now())
    updated_at = Column(TIMESTAMP(timezone=True), server_default=func.now(), onupdate=func.now())

class EarningsHistory(Base):
    __tablename__ = "earnings_history"
    
    id = Column(Integer, primary_key=True, index=True)
    ticker = Column(String(10), index=True, nullable=False)
    quarter = Column(String(10), nullable=False) # "2024-Q4"
    report_date = Column(Date)
    actual_eps = Column(DECIMAL(10, 4))
    estimated_eps = Column(DECIMAL(10, 4))
    surprise_pct = Column(DECIMAL(8, 4))
    beat = Column(Boolean)
    revenue_actual = Column(BigInteger)
    revenue_estimated = Column(BigInteger)
    created_at = Column(TIMESTAMP(timezone=True), server_default=func.now())

class Prediction(Base):
    __tablename__ = "predictions"
    
    id = Column(Integer, primary_key=True, index=True)
    ticker = Column(String(10), index=True, nullable=False)
    quarter = Column(String(10), index=True, nullable=False)
    beat_probability = Column(DECIMAL(5, 4), nullable=False)
    confidence = Column(String(10))
    confidence_lower = Column(DECIMAL(5, 4))
    confidence_upper = Column(DECIMAL(5, 4))
    primary_signal = Column(String(30))
    reasoning_summary = Column(String)
    
    sentiment_score = Column(DECIMAL(5, 4))
    revision_score = Column(DECIMAL(5, 4))
    insider_score = Column(DECIMAL(5, 4))
    momentum_score = Column(DECIMAL(5, 4))
    
    key_factors = Column(JSON)
    
    actual_beat = Column(Boolean)
    prediction_correct = Column(Boolean)
    
    nim_model = Column(String(100))
    generated_at = Column(TIMESTAMP(timezone=True), server_default=func.now())
    cached = Column(Boolean, default=False)

class SectorAccuracy(Base):
    __tablename__ = "sector_accuracy"
    
    id = Column(Integer, primary_key=True, index=True)
    sector = Column(String(100), nullable=False)
    quarter = Column(String(10), nullable=False)
    total_predictions = Column(Integer, default=0)
    correct_predictions = Column(Integer, default=0)
    accuracy_rate = Column(DECIMAL(5, 4))
    updated_at = Column(TIMESTAMP(timezone=True), server_default=func.now(), onupdate=func.now())
