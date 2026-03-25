import { useRef, useCallback } from 'react';

const WS_BASE = import.meta.env.VITE_WS_URL || 'ws://localhost:8000';

export const useWebSocket = () => {
  const ws = useRef(null);

  const connect = useCallback((ticker, onMessage) => {
    if (ws.current) ws.current.close();
    
    ws.current = new WebSocket(`${WS_BASE}/ws/predict/${ticker}`);
    
    ws.current.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        onMessage(data);
      } catch (e) {
        console.error("WS Parse error", e);
      }
    };
    
    ws.current.onerror = (e) => {
      console.error("WS Error", e);
      onMessage({ error: "Connection error" });
    };
    
  }, []);

  const disconnect = useCallback(() => {
    if (ws.current) {
      ws.current.close();
      ws.current = null;
    }
  }, []);

  return { connect, disconnect };
};
