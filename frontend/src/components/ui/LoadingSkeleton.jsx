import React from 'react';

const LoadingSkeleton = ({ lines = 3, height = '14px' }) => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', padding: '10px 0', width: '100%' }}>
      {Array.from({ length: lines }).map((_, i) => (
        <div 
          key={i} 
          style={{ 
            height, 
            backgroundColor: 'var(--bg-secondary)', 
            width: `${Math.random() * 40 + 50}%`,
            animation: 'blink 1.5s infinite',
            opacity: 0.5
          }} 
        />
      ))}
    </div>
  );
};

export default LoadingSkeleton;
