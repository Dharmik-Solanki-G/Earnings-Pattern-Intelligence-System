import React from 'react';

const ConfidenceInterval = ({ lower = 0.4, upper = 0.6 }) => {
  return (
    <div style={{ marginTop: '8px', fontFamily: 'var(--font-data)', color: 'var(--text-primary)', fontSize: '12px' }}>
      CI: [{(lower * 100).toFixed(1)}% <span style={{color: 'var(--text-dim)'}}>——●——</span> {(upper * 100).toFixed(1)}%]
    </div>
  );
};
export default ConfidenceInterval;
