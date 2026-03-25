import React, { useState, useEffect } from 'react';

const SignalRow = ({ label, score, delay }) => {
  const [width, setWidth] = useState(0);
  
  useEffect(() => {
    const timer = setTimeout(() => {
      const normalized = (score + 1) / 2 * 100;
      setWidth(normalized);
    }, delay);
    return () => clearTimeout(timer);
  }, [score, delay]);
  
  const nScore = (score + 1) / 2;
  const col = nScore > 0.6 ? 'var(--text-positive)' : nScore > 0.4 ? 'var(--text-warning)' : 'var(--text-negative)';
  const icon = score > 0.2 ? '▲' : score < -0.2 ? '▼' : '▶';

  return (
    <div style={{ display: 'flex', alignItems: 'center', marginBottom: '12px', fontFamily: 'var(--font-terminal)' }}>
      <div style={{ width: '100px', color: 'var(--text-secondary)' }}>● {label}</div>
      <div style={{ flex: 1, backgroundColor: 'var(--bg-secondary)', height: '12px', margin: '0 12px', position: 'relative' }}>
        <div style={{ 
          position: 'absolute', top: 0, left: 0, height: '100%', 
          width: `${width}%`, backgroundColor: col,
          transition: 'width 600ms cubic-bezier(0.4, 0, 0.2, 1)' 
        }} />
      </div>
      <div style={{ width: '40px', textAlign: 'right', color: 'var(--text-data)' }}>
        {(nScore * 100).toFixed(0)}%
      </div>
      <div style={{ width: '20px', textAlign: 'right', color: col }}>{icon}</div>
    </div>
  );
};

const SignalBreakdown = ({ signals = { sentiment: 0.0, revision: 0.0, insider: 0.0, momentum: 0.0 } }) => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', padding: '12px', height: '100%', justifyContent: 'center' }}>
      <SignalRow label="SENTIMENT" score={signals.sentiment || 0} delay={0} />
      <SignalRow label="REVISION" score={signals.revision || 0} delay={150} />
      <SignalRow label="INSIDER" score={signals.insider || 0} delay={300} />
      <SignalRow label="MOMENTUM" score={signals.momentum || 0} delay={450} />
    </div>
  );
};
export default SignalBreakdown;
