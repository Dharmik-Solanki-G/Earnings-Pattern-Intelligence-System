from fastapi import APIRouter, WebSocket, WebSocketDisconnect
from app.services.predictor import EarningsPredictor
import logging

logger = logging.getLogger(__name__)
router = APIRouter()
predictor = EarningsPredictor()

@router.websocket("/ws/predict/{ticker}")
async def websocket_predict(websocket: WebSocket, ticker: str):
    await websocket.accept()
    try:
        await predictor.predict(ticker, websocket=websocket)
    except WebSocketDisconnect:
        logger.info(f"WebSocket disconnected for {ticker}")
    except Exception as e:
        logger.error(f"WS error: {e}")
        try:
            await websocket.send_json({"error": str(e)})
        except:
            pass
