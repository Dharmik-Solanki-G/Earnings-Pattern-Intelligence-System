import httpx
import logging
from datetime import datetime, timedelta
from app.config import settings
from app.services.nvidia_client import NvidiaClient

logger = logging.getLogger(__name__)

class NewsAnalyzer:
    def __init__(self):
        self.nvidia_client = NvidiaClient()

    async def fetch_news(self, ticker: str, company_name: str, days: int = 30) -> list[dict]:
        try:
            today = datetime.now()
            startdt = (today - timedelta(days=days)).strftime("%Y-%m-%d")
            
            if not settings.news_api_key:
                logger.warning("No NewsAPI key provided. Using mock news.")
                return self._mock_news(ticker)
                
            query = f"{company_name} earnings OR revenue OR guidance"
            url = f"{settings.news_api_base_url}/everything?q={query}&from={startdt}&language=en&sortBy=relevance&apiKey={settings.news_api_key}"
            
            async with httpx.AsyncClient() as client:
                res = await client.get(url)
                if res.status_code == 200:
                    data = res.json()
                    articles = data.get("articles", [])[:20]
                    return [{"title": a.get("title", ""), "description": a.get("description", "")} for a in articles]
                return self._mock_news(ticker)
        except Exception as e:
            logger.error(f"Error fetching news: {e}")
            return self._mock_news(ticker)
            
    async def compute_sentiment_score(self, articles: list[dict]) -> dict:
        if not articles:
            return {
                "overall_score": 0.0,
                "article_count": 0,
                "top_bullish_headline": "",
                "top_bearish_headline": ""
            }
            
        texts_to_embed = [f"{a.get('title')} {a.get('description')}" for a in articles]
        
        # Add anchors for cosine similarity metric
        texts_to_embed.append("beat earnings expectations strong guidance revenue growth")
        texts_to_embed.append("miss earnings expectations weak guidance revenue decline shortfall")
        
        embeddings = await self.nvidia_client.get_embeddings(texts_to_embed)
        if not embeddings or len(embeddings) < len(texts_to_embed):
            return {"overall_score": 0.0, "article_count": len(articles), "top_bullish_headline": "", "top_bearish_headline": ""}
            
        import numpy as np
        def cosine_sim(a, b):
            return np.dot(a, b) / (np.linalg.norm(a) * np.linalg.norm(b) + 1e-9)
            
        bull_emb = embeddings[-2]
        bear_emb = embeddings[-1]
        article_embs = embeddings[:-2]
        
        scores = []
        for emp in article_embs:
            bull_sim = cosine_sim(emp, bull_emb)
            bear_sim = cosine_sim(emp, bear_emb)
            scores.append(bull_sim - bear_sim)
            
        overall = np.mean(scores)
        # Rescale the diff to be roughly [-1 to 1]
        overall = float(max(-1.0, min(1.0, overall * 5.0)))
        
        top_bull_idx = np.argmax(scores)
        top_bear_idx = np.argmin(scores)
        
        return {
            "overall_score": overall,
            "article_count": len(articles),
            "top_bullish_headline": articles[top_bull_idx].get("title", ""),
            "top_bearish_headline": articles[top_bear_idx].get("title", "")
        }
        
    async def analyze(self, ticker: str, company_name: str) -> dict:
        articles = await self.fetch_news(ticker, company_name)
        return await self.compute_sentiment_score(articles)
        
    def _mock_news(self, ticker: str):
        return [
            {"title": f"{ticker} announces strong Q4 expectations", "description": "Analysts praise upcoming earnings."},
            {"title": f"Some concerns ahead of {ticker} earnings call", "description": "Supply chain might impact margins."}
        ]
