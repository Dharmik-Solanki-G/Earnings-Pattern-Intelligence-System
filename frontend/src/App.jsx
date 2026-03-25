import React, { useState } from 'react';
import TerminalHeader from './components/layout/TerminalHeader';
import StatusBar from './components/layout/StatusBar';
import PanelGrid from './components/layout/PanelGrid';
import TickerSearch from './components/search/TickerSearch';
import DataPanel from './components/ui/DataPanel';
import ProbabilityGauge3D from './components/charts/ProbabilityGauge3D';
import SignalCluster3D from './components/charts/SignalCluster3D';
import KeyFactors from './components/prediction/KeyFactors';
import EarningsBarChart3D from './components/charts/EarningsBarChart3D';
import SectorRadar3D from './components/charts/SectorRadar3D';
import HistoricalLine from './components/charts/HistoricalLine';
import LoadingSkeleton from './components/ui/LoadingSkeleton';
import ErrorPanel from './components/ui/ErrorPanel';
import { usePredictionStore } from './store/predictionStore';
import { usePredict } from './hooks/usePredict';

import './styles/globals.css';
import './styles/bloomberg.css';

function App() {
  const { predictionResult, sectorData, isLoading, error } = usePredictionStore();
  const { fetchPrediction } = usePredict();
  const [activeFullscreenPanel, setActiveFullscreenPanel] = useState(null);

  const handleTickerSelect = (ticker) => {
    fetchPrediction(ticker);
  };

  const toggleExpand = (panelId) => {
    setActiveFullscreenPanel(activeFullscreenPanel === panelId ? null : panelId);
  };

  return (
    <div className="app-container" style={{ display: 'flex', flexDirection: 'column', height: '100vh', backgroundColor: '#000' }}>
      <TerminalHeader />
      
      <main style={{ flex: 1, padding: '8px', overflow: 'hidden', position: 'relative' }}>
        <div style={{ marginBottom: '8px' }}>
          <TickerSearch onSelect={handleTickerSelect} />
        </div>

        {error && <ErrorPanel message={error} />}

        <PanelGrid>
          {/* Main Prediction Panel */}
          <DataPanel 
            title="PREDICTION ENGINE (3D GAUGE)"
            isExpanded={activeFullscreenPanel === 'prediction'}
            onExpandToggle={() => toggleExpand('prediction')}
          >
            {predictionResult ? (
              <ProbabilityGauge3D 
                probability={predictionResult.beat_probability} 
                confidenceInterval={predictionResult.confidence_interval}
              />
            ) : (
                isLoading ? <LoadingSkeleton lines={10} /> : <div style={{ color: 'var(--text-dim)', padding: '20px' }}>ENTER TICKER TO INITIALIZE ANALYTICS_</div>
            )}
          </DataPanel>

          {/* Signal Decomposition */}
          <DataPanel 
            title="SIGNAL ARCHITECTURE (3D CLUSTER)"
            isExpanded={activeFullscreenPanel === 'signals'}
            onExpandToggle={() => toggleExpand('signals')}
          >
            {predictionResult ? (
              <SignalCluster3D signals={predictionResult.signal_scores} />
            ) : (
                isLoading ? <LoadingSkeleton lines={10} /> : <div style={{ color: 'var(--text-dim)', padding: '20px' }}>AWAITING SIGNALS_</div>
            )}
          </DataPanel>

          {/* 3D History */}
          <DataPanel 
            title="EARNINGS SURPRISE HISTORY (3D)"
            isExpanded={activeFullscreenPanel === 'history'}
            onExpandToggle={() => toggleExpand('history')}
          >
            {predictionResult ? (
              <EarningsBarChart3D data={predictionResult.earnings_history} />
            ) : (
                isLoading ? <LoadingSkeleton lines={10} /> : <div style={{ color: 'var(--text-dim)', padding: '20px' }}>AWAITING DATA_</div>
            )}
          </DataPanel>

          {/* Key Drivers */}
          <DataPanel 
            title="KEY FACTORS"
            isExpanded={activeFullscreenPanel === 'factors'}
            onExpandToggle={() => toggleExpand('factors')}
          >
            {predictionResult ? (
              <KeyFactors factors={predictionResult.key_factors} reasoning={predictionResult.reasoning_summary} />
            ) : (
                isLoading ? <LoadingSkeleton lines={10} /> : <div style={{ color: 'var(--text-dim)', padding: '20px' }}>AWAITING FACTORS_</div>
            )}
          </DataPanel>

          {/* Line Chart */}
          <DataPanel 
            title="HISTORICAL EPS TREND"
            isExpanded={activeFullscreenPanel === 'trend'}
            onExpandToggle={() => toggleExpand('trend')}
          >
            {predictionResult ? (
              <HistoricalLine data={predictionResult.earnings_history} />
            ) : (
                isLoading ? <LoadingSkeleton lines={10} /> : <div style={{ color: 'var(--text-dim)', padding: '20px' }}>AWAITING TREND_</div>
            )}
          </DataPanel>

          {/* Sector Comparison */}
          <DataPanel 
            title="SECTOR COMPARISON (3D RADAR)"
            isExpanded={activeFullscreenPanel === 'radar'}
            onExpandToggle={() => toggleExpand('radar')}
          >
            {predictionResult ? (
              <SectorRadar3D stockData={predictionResult} sectorData={sectorData} />
            ) : (
                isLoading ? <LoadingSkeleton lines={10} /> : <div style={{ color: 'var(--text-dim)', padding: '20px' }}>AWAITING COMPARISON_</div>
            )}
          </DataPanel>
        </PanelGrid>
      </main>

      <StatusBar />
    </div>
  );
}

export default App;
