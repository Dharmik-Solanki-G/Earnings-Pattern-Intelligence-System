import React from 'react';

const PanelGrid = ({ children }) => {
  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)',
      gridTemplateRows: 'auto minmax(0, 1fr) minmax(0, 1fr)',
      gap: '8px',
      padding: '8px',
      height: 'calc(100vh - var(--header-height) - var(--statusbar-height))',
      width: '100%',
      backgroundColor: 'var(--bg-primary)'
    }}>
      {children}
    </div>
  );
};

export default PanelGrid;
