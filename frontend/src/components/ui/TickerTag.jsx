import React from 'react';

const TickerTag = ({ ticker, type = 'accent' }) => {
  const colorMap = {
    accent: 'var(--text-accent)',
    positive: 'var(--text-positive)',
    negative: 'var(--text-negative)',
    warning: 'var(--text-warning)'
  };

  return (
    <span style={{
      color: colorMap[type],
      fontFamily: 'var(--font-terminal)',
      fontWeight: 'bold',
      padding: '2px 4px',
      backgroundColor: `rgba(${type === 'positive' ? '0,212,170' : type === 'negative' ? '255,51,102' : type === 'warning' ? '255,170,0' : '255,105,0'}, 0.1)`,
      borderRadius: '2px',
      border: `1px solid ${colorMap[type]}`,
      display: 'inline-block',
      fontSize: '0.9em'
    }}>
      {ticker}
    </span>
  );
};

export default TickerTag;
