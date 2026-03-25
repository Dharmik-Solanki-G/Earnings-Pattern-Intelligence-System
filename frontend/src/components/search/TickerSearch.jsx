import React, { useRef, useEffect } from 'react';
import { useTickerSearch } from '../../hooks/useTickerSearch';
import { usePredict } from '../../hooks/usePredict';

const TickerSearch = () => {
  const { query, setQuery, results, isSearching } = useTickerSearch();
  const { fetchPrediction } = usePredict();
  const inputRef = useRef(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleSelect = (ticker) => {
    setQuery('');
    fetchPrediction(ticker);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && results.length > 0) {
      handleSelect(results[0].ticker);
    } else if (e.key === 'Enter' && query.trim()) {
      handleSelect(query.trim());
    }
  };

  return (
    <div style={{ position: 'relative', width: '100%', gridColumn: '1 / -1' }}>
      <div style={{ display: 'flex', alignItems: 'center', background: 'var(--bg-input)', borderLeft: '3px solid var(--border-accent)' }}>
        <span style={{ padding: '0 12px', color: 'var(--text-accent)', fontFamily: 'var(--font-terminal)' }}>{'>'}</span>
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="ENTER TICKER OR COMPANY NAME_"
          style={{
            width: '100%',
            background: 'transparent',
            border: 'none',
            padding: '12px 12px 12px 0',
            color: 'var(--text-primary)',
            fontFamily: 'var(--font-terminal)',
            fontSize: '16px',
            outline: 'none',
            textTransform: 'uppercase'
          }}
          spellCheck={false}
          autoComplete="off"
        />
      </div>

      {query && (
        <div style={{
          position: 'absolute',
          top: '100%',
          left: 0,
          right: 0,
          background: 'var(--bg-panel)',
          border: '1px solid var(--border-primary)',
          boxShadow: '0 8px 16px rgba(0,0,0,0.5)',
          zIndex: 100,
          maxHeight: '300px',
          overflowY: 'auto'
        }}>
          {isSearching ? (
            <div style={{ padding: '12px', color: 'var(--text-secondary)', fontFamily: 'var(--font-terminal)' }}>SEARCHING...</div>
          ) : results.length > 0 ? (
            results.map((r, i) => (
              <div
                key={r.ticker}
                onClick={() => handleSelect(r.ticker)}
                style={{
                  padding: '12px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  cursor: 'pointer',
                  borderBottom: i < results.length - 1 ? '1px solid var(--border-dim)' : 'none',
                  fontFamily: 'var(--font-terminal)',
                  backgroundColor: i === 0 ? 'var(--bg-panel-hover)' : 'transparent'
                }}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--bg-panel-hover)'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = i === 0 ? 'var(--bg-panel-hover)' : 'transparent'}
              >
                <div style={{ display: 'flex', gap: '16px' }}>
                  <span style={{ color: 'var(--text-accent)', fontWeight: 'bold', width: '60px' }}>{r.ticker}</span>
                  <span style={{ color: 'var(--text-primary)' }}>{r.name}</span>
                </div>
                <span style={{ color: 'var(--text-secondary)' }}>{r.sector}</span>
              </div>
            ))
          ) : (
            <div style={{ padding: '12px', color: 'var(--text-secondary)', fontFamily: 'var(--font-terminal)' }}>
              NO MATCHES FOUND. PRESS ENTER TO SEARCH YAHOO FINANCE.
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default TickerSearch;
