import json
import logging
from datetime import datetime, timezone
import asyncio
from app.cache import cache
from app.services.data_fetcher import DataFetcher
from app.services.news_analyzer import NewsAnalyzer
from app.services.insider_tracker import InsiderTracker
from app.services.feature_engineer import FeatureEngineer
from app.services.nvidia_client import NvidiaClient
from app.utils.accuracy_tracker import AccuracyTracker

logger = logging.getLogger(__name__)

class EarningsPredictor:
    def __init__(self):
        self.data_fetcher = DataFetcher()
        self.news_analyzer = NewsAnalyzer()
        self.insider_tracker = InsiderTracker()
        self.feature_engineer = FeatureEngineer()
        self.nvidia_client = NvidiaClient()
        self.accuracy_tracker = AccuracyTracker()

    async def predict(self, ticker: str, websocket=None) -> dict:
        ticker = ticker.upper()
        cache_key = f"predict:{ticker}"
        
        async def send_ws(msg):
            if websocket:
                await websocket.send_json(msg)
                
        # 1. Check Cache
        cached_result = await cache.get(cache_key)
        if cached_result:
            cached_result["cached"] = True
            await send_ws({"step": "complete", "progress": 100, "result": cached_result})
            return cached_result
            
        # 2. Fetch Data
        await send_ws({"step": "fetching_data", "progress": 20, "message": "Fetching Yahoo Finance data..."})
        logger.info(f"Fetching data for {ticker}")
        
        sector_info = await self.data_fetcher.get_sector_info(ticker) or {}
        company_name = sector_info.get("company_name", ticker)
        sector_name = sector_info.get("sector", "Unknown")
        
        await send_ws({"step": "analyzing_news", "progress": 45, "message": f"Analyzing news for {company_name}..."})
        
        data_results = await asyncio.gather(
            self.data_fetcher.get_all_features(ticker),
            self.news_analyzer.analyze(ticker, company_name),
            self.insider_tracker.get_insider_activity(ticker)
        )
        
        raw_features = data_results[0]
        sentiment_data = data_results[1]
        insider_data = data_results[2]
        
        # 3. Feature Engineering
        await send_ws({"step": "feature_engineering", "progress": 60, "message": "Building model inputs..."})
        feature_vector = self.feature_engineer.build_feature_vector(raw_features, insider_data, sentiment_data)
        signal_scores = self.feature_engineer.compute_signal_scores(feature_vector)
        history = raw_features.get("history", [])
        
        # 4. NIM API Call
        await send_ws({"step": "running_nim", "progress": 70, "message": "Running NVIDIA NIM inference..."})
        logger.info(f"Calling NIM for {ticker}")
        nim_prediction = await self.nvidia_client.predict_earnings(ticker, feature_vector, history)
        
        # 5. Accuracy Tracking
        await send_ws({"step": "accuracy", "progress": 90, "message": "Fetching accuracy history..."})
        model_acc = await self.accuracy_tracker.compute_rolling_accuracy()
        ticker_acc = await self.accuracy_tracker.compute_rolling_accuracy(ticker=ticker)
        sector_acc = await self.accuracy_tracker.compute_rolling_accuracy(sector=sector_name)
        
        prediction_date = "2024-Q4" # Future hardcoded mapping logic
        
        result = {
            "ticker": ticker,
            "company_name": company_name,
            "sector": sector_name,
            "earnings_date": prediction_date,
            "beat_probability": float(nim_prediction.get("beat_probability", 0.5)),
            "confidence": nim_prediction.get("confidence", "medium"),
            "confidence_interval": nim_prediction.get("confidence_interval", {"lower": 0.4, "upper": 0.6}),
            "signal_scores": signal_scores,
            "key_factors": nim_prediction.get("key_factors", []),
            "reasoning_summary": nim_prediction.get("reasoning_summary", ""),
            "earnings_history": history,
            "historical_accuracy": {
                "ticker_accuracy": float(ticker_acc),
                "sector_accuracy": float(sector_acc),
                "model_accuracy": float(model_acc)
            },
            "cached": False,
            "generated_at": datetime.now(timezone.utc).isoformat()
        }
        
        # Store DB record
        db_record = {
            "ticker": ticker,
            "quarter": prediction_date,
            "beat_probability": result["beat_probability"],
            "confidence": result["confidence"],
            "confidence_lower": result["confidence_interval"]["lower"],
            "confidence_upper": result["confidence_interval"]["upper"],
            "primary_signal": nim_prediction.get("primary_signal", "none"),
            "reasoning_summary": result["reasoning_summary"],
            "sentiment_score": signal_scores["sentiment"],
            "revision_score": signal_scores["revision"],
            "insider_score": signal_scores["insider"],
            "momentum_score": signal_scores["momentum"],
            "key_factors": result["key_factors"],
            "nim_model": "nvidia/llama-3.1-nemotron-ultra-253b-v1"
        }
        await self.accuracy_tracker.record_prediction(db_record)
        
        await cache.set(cache_key, result)
        await send_ws({"step": "complete", "progress": 100, "result": result})
        
        return result
