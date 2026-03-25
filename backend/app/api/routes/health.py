from fastapi import APIRouter
from sqlalchemy import text
from app.database import engine
from app.cache import cache

router = APIRouter()

@router.get("/api/health")
async def health_check():
    db_status = "ok"
    try:
        async with engine.begin() as conn:
            await conn.execute(text("SELECT 1"))
    except Exception as e:
        db_status = str(e)
        
    redis_status = "ok"
    if cache.client:
        try:
            await cache.client.ping()
        except Exception as e:
            redis_status = str(e)
    else:
        redis_status = "not_connected"
        
    status = "ok" if db_status == "ok" and redis_status == "ok" else "error"
    return {
        "status": status,
        "database": db_status,
        "redis": redis_status
    }
