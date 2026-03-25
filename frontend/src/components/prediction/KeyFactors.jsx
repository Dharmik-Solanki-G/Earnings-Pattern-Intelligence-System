import React from 'react';

const KeyFactors = ({ factors = [] }) => {
  if (!factors || !factors.length) return <div style={{ color: 'var(--text-dim)', padding: '12px', fontFamily: 'var(--font-terminal)' }}>AWAITING DATA...</div>;
  
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', padding: '8px' }}>
      {factors.map((f, i) => {
        const isBullish = f.direction === 'bullish';
        const color = isBullish ? 'var(--text-positive)' : 'var(--text-negative)';
        const icon = isBullish ? '▲' : '▼';
        
        return (
          <div key={i} style={{ display: 'flex', gap: '12px', alignItems: 'flex-start', fontFamily: 'var(--font-terminal)', fontSize: '13px' }}>
            <div style={{ color, fontSize: '14px', marginTop: '-2px' }}>{icon}</div>
            <div style={{ color: 'var(--text-primary)', lineHeight: '1.4' }}>
              {f.factor}
              <span style={{ color: 'var(--text-dim)', marginLeft: '8px', fontSize: '11px', textTransform: 'uppercase' }}>
                [{f.strength}]
              </span>
            </div>
          </div>
        )
      })}
    </div>
  );
};
export default KeyFactors;
