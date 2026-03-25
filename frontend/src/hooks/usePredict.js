import axios from 'axios';
import { usePredictionStore } from '../store/predictionStore';
import { useWebSocket } from './useWebSocket';

const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000';

export const usePredict = () => {
  const { setPredictionData, setSectorData, setLoadingState, setError } = usePredictionStore();
  const { connect, disconnect } = useWebSocket();

  const fetchPrediction = async (ticker) => {
    try {
      setLoadingState(true, 'Initializing connection...', 5);
      setError(null);
      
      connect(ticker, (msg) => {
        if (msg.step && msg.progress) {
          setLoadingState(true, msg.message || msg.step, msg.progress);
        }
        if (msg.step === 'complete' && msg.result) {
          setPredictionData(msg.result);
          fetchSecondaryData(msg.result.sector);
          setLoadingState(false, '', 100);
          disconnect();
        }
        if (msg.error) {
          setError(msg.error);
          setLoadingState(false);
          disconnect();
        }
      });
    } catch (err) {
      setError(err.message || 'Failed to start prediction stream');
      setLoadingState(false);
    }
  };

  const fetchSecondaryData = async (sector) => {
    try {
      if (sector) {
        const res = await axios.get(`${API_BASE}/api/sector/${sector}`);
        setSectorData(res.data);
      }
    } catch (e) {
      console.warn("Failed fetching secondary data", e);
    }
  };

  return { fetchPrediction };
};
