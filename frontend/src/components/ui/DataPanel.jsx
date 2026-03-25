import React, { useState } from 'react';

const DataPanel = ({ title, children, style = {}, isExpanded = false, onExpandToggle }) => {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <div 
      className={`bloomberg-panel ${isExpanded ? 'fullscreen-panel' : ''}`} 
      style={{ height: isCollapsed ? 'auto' : '100%', ...style }}
    >
      {title && (
        <div className="bloomberg-panel-header">
          <div style={{ flex: 1 }}>{title}</div>
          <div className="panel-controls">
            <button 
              className="panel-control-btn" 
              onClick={() => setIsCollapsed(!isCollapsed)}
              title={isCollapsed ? "Expand Content" : "Collapse Content"}
            >
              {isCollapsed ? '[+]' : '[−]'}
            </button>
            {onExpandToggle && (
              <button 
                className="panel-control-btn" 
                onClick={onExpandToggle}
                title={isExpanded ? "Restore" : "Full Screen"}
              >
                {isExpanded ? '◱' : '□'}
              </button>
            )}
          </div>
        </div>
      )}
      {!isCollapsed && (
        <div style={{ padding: '12px', flex: 1, overflow: 'auto', position: 'relative' }} className="terminal-scroll">
          {children}
        </div>
      )}
    </div>
  );
};

export default DataPanel;
