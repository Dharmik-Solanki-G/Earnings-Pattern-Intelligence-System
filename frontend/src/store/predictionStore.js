import { create } from 'zustand';

export const usePredictionStore = create((set) => ({
  tickerInfo: null,
  predictionResult: null,
  sectorData: null,
  
  isLoading: false,
  loadingStep: '',
  loadingProgress: 0,
  error: null,
  
  setPredictionData: (data) => set({ 
      predictionResult: data, 
      tickerInfo: { ticker: data.ticker, name: data.company_name }
  }),
  setSectorData: (data) => set({ sectorData: data }),
  
  setLoadingState: (isLoading, step = '', progress = 0) => set({ isLoading, loadingStep: step, loadingProgress: progress }),
  setError: (error) => set({ error, isLoading: false })
}));
