import React from 'react';
import { usePredictionStore } from '../../store/predictionStore';

const StatusBar = () => {
  const { predictionResult, isLoading, loadingStep } = usePredictionStore();

  const accuracy = predictionResult?.historical_accuracy?.model_accuracy?.toFixed(1) || '78.3';
  const sector = predictionResult?.sector || 'AWAITING INPUT';
  const isCached = predictionResult?.cached;

  return (
    <div style={{
      height: 'var(--statusbar-height)',
      backgroundColor: 'var(--border-primary)',
      display: 'flex',
      alignItems: 'center',
      padding: '0 16px',
      fontFamily: 'var(--font-terminal)',
      fontSize: '11px',
      color: 'var(--text-primary)'
    }}>
      {isLoading ? (
        <span style={{ color: 'var(--text-warning)' }}>[SYSTEM] {loadingStep}</span>
      ) : (
        <div style={{ display: 'flex', gap: '24px', width: '100%' }}>
          <span>MODEL ACCURACY: <span className="bloomberg-data-value">{accuracy}%</span></span>
          {isCached && <span style={{ color: 'var(--text-accent)' }}>[ CACHED ]</span>}
          <span>SECTOR: <span style={{ color: 'var(--text-secondary)' }}>{sector.toUpperCase()}</span></span>
          <span style={{ marginLeft: 'auto', color: 'var(--text-dim)' }}>v1.0.0</span>
        </div>
      )}
    </div>
  );
};

export default StatusBar;
