import { useState, useEffect, useRef } from 'react';

// Static mocked ticker list for fallback
const STATIC_TICKERS = [
  { ticker: 'AAPL', name: 'Apple Inc.', sector: 'Technology' },
  { ticker: 'NVDA', name: 'NVIDIA Corporation', sector: 'Technology' },
  { ticker: 'MSFT', name: 'Microsoft Corporation', sector: 'Technology' },
  { ticker: 'AMZN', name: 'Amazon.com Inc.', sector: 'Consumer Cyclical' },
  { ticker: 'META', name: 'Meta Platforms Inc.', sector: 'Communication Services' },
  { ticker: 'GOOGL', name: 'Alphabet Inc.', sector: 'Communication Services' },
  { ticker: 'TSLA', name: 'Tesla Inc.', sector: 'Consumer Cyclical' }
];

export const useTickerSearch = (delay = 300) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const timeoutRef = useRef(null);

  useEffect(() => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);

    if (!query.trim()) {
      setResults([]);
      setIsSearching(false);
      return;
    }

    setIsSearching(true);
    timeoutRef.current = setTimeout(() => {
      const lowerQuery = query.toLowerCase();
      // Filter static list
      const matches = STATIC_TICKERS.filter(
        t => t.ticker.toLowerCase().includes(lowerQuery) || t.name.toLowerCase().includes(lowerQuery)
      );
      setResults(matches);
      setIsSearching(false);
    }, delay);

    return () => clearTimeout(timeoutRef.current);
  }, [query, delay]);

  return { query, setQuery, results, isSearching };
};
