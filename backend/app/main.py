from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager
from app.config import settings
from app.database import engine, Base
from app.cache import cache
from app.api.routes import health, predict, history, sector
from app.api import websocket

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Connect Redis
    await cache.connect()
    
    yield
    
    # Shutdown
    await cache.disconnect()
    await engine.dispose()

app = FastAPI(title="EPSILON", version="1.0.0", lifespan=lifespan)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Routes
app.include_router(health.router)
app.include_router(predict.router)
app.include_router(history.router)
app.include_router(sector.router)
app.include_router(websocket.router)
