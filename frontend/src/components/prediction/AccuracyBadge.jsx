import React from 'react';

const AccuracyBadge = ({ accuracy = 78.3 }) => {
  return (
    <span style={{ 
      backgroundColor: 'var(--bg-secondary)', 
      padding: '2px 6px', 
      border: '1px solid var(--border-primary)',
      borderRadius: '2px',
      fontFamily: 'var(--font-data)',
      color: 'var(--text-positive)',
      marginLeft: '8px'
    }}>
      {accuracy.toFixed(1)}%
    </span>
  );
};
export default AccuracyBadge;
