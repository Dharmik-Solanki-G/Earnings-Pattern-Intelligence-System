import json
import logging
from openai import AsyncOpenAI
from app.config import settings

logger = logging.getLogger(__name__)

class NvidiaClient:
    def __init__(self):
        self.client = AsyncOpenAI(
            base_url=settings.nvidia_base_url,
            api_key=settings.nvidia_api_key or "DUMMY_KEY_FOR_BUILD"
        )
    
    async def predict_earnings(self, ticker: str, features: dict, history: list) -> dict:
        prompt = self._build_prediction_prompt(ticker, features, history)
        
        try:
            response = await self.client.chat.completions.create(
                model=settings.nvidia_llm_model,
                messages=[
                    {
                        "role": "system", 
                        "content": "You are an expert equity analyst specializing in earnings surprise prediction. Analyze the provided quantitative signals and historical data to predict whether this company will beat or miss analyst EPS estimates. Respond ONLY in valid JSON format."
                    },
                    {"role": "user", "content": prompt}
                ],
                temperature=0.1,
                max_tokens=1024
            )
            content = response.choices[0].message.content
            if not content:
                raise ValueError("Empty NIM response")
                
            # Strip markdown formatting
            content = content.strip()
            if content.startswith("```json"):
                content = content[7:-3]
            elif content.startswith("```"):
                content = content[3:-3]
            return json.loads(content.strip())
        except Exception as e:
            logger.error(f"NIM Prediction error: {e}")
            return self._fallback_prediction()
            
    async def get_embeddings(self, texts: list[str]) -> list[list[float]]:
        if not texts:
            return []
        try:
            response = await self.client.embeddings.create(
                input=texts,
                model=settings.nvidia_embed_model,
                extra_body={"input_type": "query"}
            )
            return [data.embedding for data in response.data]
        except Exception as e:
            logger.error(f"NIM Embeddings error: {e}")
            # Mock 1024-dim embedding on failure
            return [[0.0] * 1024 for _ in texts]
            
    def _build_prediction_prompt(self, ticker: str, features: dict, history: list) -> str:
        return f"""
Analyze the earnings outlook for {ticker}.
Historical Earnings:
{json.dumps(history, indent=2)}

Quantitative Signal Features:
{json.dumps(features, indent=2)}

Based on these signals, predict the earnings surprise outcome.
Provide your response strictly in the following JSON schema:
{{
  "beat_probability": 0.78,
  "confidence": "high|medium|low",
  "confidence_interval": {{"lower": 0.65, "upper": 0.88}},
  "primary_signal": "analyst_revision|sentiment|insider|momentum",
  "key_factors": [
    {{"factor": "string description", "direction": "bullish|bearish", "strength": "strong|moderate|weak"}}
  ],
  "reasoning_summary": "2-3 sentence plain English explanation"
}}
Ensure exactly 4 informative elements in the key_factors array. No formatting outside of the JSON representation.
"""

    def _fallback_prediction(self):
        return {
          "beat_probability": 0.65,
          "confidence": "medium",
          "confidence_interval": {"lower": 0.50, "upper": 0.80},
          "primary_signal": "momentum",
          "key_factors": [
            {"factor": "Positive price momentum leading to earnings", "direction": "bullish", "strength": "moderate"},
            {"factor": "Average insider activity", "direction": "bullish", "strength": "weak"},
            {"factor": "Standard analyst consensus", "direction": "bullish", "strength": "moderate"},
            {"factor": "Neutral news sentiment", "direction": "bearish", "strength": "weak"}
          ],
          "reasoning_summary": "In the absence of NIM API connectivity, falling back to basic technicals indicating an average historical beat probability."
        }
