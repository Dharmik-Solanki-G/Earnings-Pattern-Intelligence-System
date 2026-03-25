import React, { useState, useEffect } from 'react';

const TerminalHeader = () => {
  const [time, setTime] = useState(new Date().toLocaleTimeString());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date().toLocaleTimeString()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div style={{
      height: 'var(--header-height)',
      backgroundColor: 'var(--bg-secondary)',
      borderBottom: 'var(--panel-border)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 16px',
      fontFamily: 'var(--font-terminal)',
      color: 'var(--text-secondary)'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <span style={{ color: 'var(--text-accent)', fontWeight: 'bold' }}>[EPSILON]</span>
        <span>EARNINGS PATTERN INTELLIGENCE SYSTEM</span>
      </div>
      <div style={{ display: 'flex', gap: '16px' }}>
        <span>{time}</span>
        <span className="blinking-cursor" style={{ color: 'var(--text-positive)' }}>ONLINE</span>
      </div>
    </div>
  );
};

export default TerminalHeader;
