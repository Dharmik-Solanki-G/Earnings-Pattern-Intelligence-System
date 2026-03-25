import json
from typing import Any, Optional
import redis.asyncio as redis
from app.config import settings

class RedisCache:
    def __init__(self):
        self.client: Optional[redis.Redis] = None

    async def connect(self):
        self.client = redis.from_url(settings.redis_url, decode_responses=True)

    async def disconnect(self):
        if self.client:
            await self.client.close()

    async def get(self, key: str) -> Optional[Any]:
        if not self.client:
            return None
        data = await self.client.get(key)
        if data:
            return json.loads(data)
        return None

    async def set(self, key: str, value: Any, ttl: int = settings.redis_ttl_seconds):
        if not self.client:
            return
        await self.client.set(key, json.dumps(value), ex=ttl)

cache = RedisCache()
