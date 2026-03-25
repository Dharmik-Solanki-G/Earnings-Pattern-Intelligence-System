import logging

logger = logging.getLogger(__name__)

class FeatureEngineer:
    def build_feature_vector(self, raw_data: dict, insider_data: dict, sentiment_data: dict) -> dict:
        """Normalize and combine all signals into final feature dict"""
        try:
            # Extract
            estimates = raw_data.get("estimates", {})
            momentum = raw_data.get("momentum", {})
            
            # 1. Analyst Revision Signal
            est_rev_30d = estimates.get("estimate_revision_30d", 0.0)
            # Normalize to -1 to 1 (Assume max 20% revision is extreme)
            est_rev_norm = max(-1.0, min(1.0, est_rev_30d / 0.2))
            
            high = estimates.get("target_high", 1) or 1
            low = estimates.get("target_low", 1) or 1
            spread = (high - low) / low if low > 0 else 0
            # consensus strength: tighter range = higher strength (1.0 to 0.0)
            analyst_consensus = max(0.0, 1.0 - (spread * 2))
            
            analyst_count = estimates.get("number_of_analysts", 0)
            analyst_count_norm = min(1.0, analyst_count / 50.0)
            
            # 2. Sentiment Signal
            sentiment_score = sentiment_data.get("overall_score", 0.0)
            news_volume = sentiment_data.get("article_count", 0)
            news_volume_score = min(1.0, news_volume / 20.0)
            
            # 3. Insider Activity
            insider_score = insider_data.get("insider_score", 0.0)
            
            # 4. Price Momentum
            ret_30d = momentum.get("price_momentum_30d", 0.0)
            momentum_30d_norm = max(-1.0, min(1.0, ret_30d / 0.3)) # normalize ~ 30% move
            
            vol_anomaly = momentum.get("volume_anomaly", 1.0)
            vol_anomaly_norm = min(2.0, vol_anomaly)
            
            rsi = momentum.get("rsi_14d", 50.0)
            rsi_norm = rsi / 100.0
            
            iv = momentum.get("implied_volatility", 0.0)
            iv_rank = min(1.0, iv) # simple fallback
            
            features = {
                "estimate_revision_30d": float(est_rev_norm),
                "analyst_consensus_strength": float(analyst_consensus),
                "analyst_count_normalized": float(analyst_count_norm),
                "news_sentiment_score": float(sentiment_score),
                "news_volume_score": float(news_volume_score),
                "insider_score": float(insider_score),
                "price_momentum_30d": float(momentum_30d_norm),
                "volume_anomaly": float(vol_anomaly_norm),
                "rsi_normalized": float(rsi_norm),
                "implied_vol_rank": float(iv_rank)
            }
            return features
        except Exception as e:
            logger.error(f"Error building features: {e}")
            # Fallback safe features
            return {
                "estimate_revision_30d": 0.0,
                "analyst_consensus_strength": 0.5,
                "analyst_count_normalized": 0.5,
                "news_sentiment_score": 0.0,
                "news_volume_score": 0.5,
                "insider_score": 0.0,
                "price_momentum_30d": 0.0,
                "volume_anomaly": 1.0,
                "rsi_normalized": 0.5,
                "implied_vol_rank": 0.5
            }
    
    def compute_signal_scores(self, features: dict) -> dict:
        """
        Returns 4 high-level signal scores (each -1 to 1):
        """
        # Analyst revision signal (weight: 0.30)
        # Using a weighted mix of components
        rev_30d = features["estimate_revision_30d"]
        strength = (features["analyst_consensus_strength"] - 0.5) * 2 # map 0-1 to -1 to 1
        revision_signal = (rev_30d * 0.7) + (strength * 0.3)
        revision_signal = max(-1.0, min(1.0, revision_signal))
        
        # Sentiment signal (weight: 0.25)
        sentiment_signal = features["news_sentiment_score"]
        
        # Insider signal (weight: 0.20)
        insider_signal = features["insider_score"]
        
        # Price Momentum signal (weight: 0.25)
        mom = features["price_momentum_30d"]
        rsi_centered = (features["rsi_normalized"] - 0.5) * 2
        momentum_signal = (mom * 0.7) + (rsi_centered * 0.3)
        momentum_signal = max(-1.0, min(1.0, momentum_signal))
        
        return {
            "sentiment": float(sentiment_signal),
            "revision": float(revision_signal),
            "insider": float(insider_signal),
            "momentum": float(momentum_signal)
        }
