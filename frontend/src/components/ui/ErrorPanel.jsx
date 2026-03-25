import React from 'react';

const ErrorPanel = ({ message }) => {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      height: '100%',
      color: 'var(--text-negative)',
      fontFamily: 'var(--font-terminal)',
      textAlign: 'center',
      padding: '24px'
    }}>
      <div style={{ fontSize: '24px', marginBottom: '12px' }}>[!]</div>
      <div>SYSTEM ERROR: {message || 'Data unavailable'}</div>
    </div>
  );
};

export default ErrorPanel;
