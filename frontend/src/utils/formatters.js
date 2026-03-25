export const formatCurrency = (value) => {
  if (value === null || value === undefined) return 'N/A';
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value);
};

export const formatCompactNumber = (number) => {
  if (number === null || number === undefined) return 'N/A';
  return new Intl.NumberFormat('en-US', {
    notation: "compact",
    compactDisplay: "short",
    maximumFractionDigits: 1
  }).format(number);
};

export const formatPercent = (value, decimals = 1, forceSign = false) => {
  if (value === null || value === undefined) return 'N/A';
  const prefix = forceSign && value > 0 ? '+' : '';
  return prefix + Number(value).toFixed(decimals) + '%';
};

export const formatDecimal = (value, decimals = 2) => {
  if (value === null || value === undefined) return 'N/A';
  return Number(value).toFixed(decimals);
};

export const formatDate = (isoString) => {
  if (!isoString) return 'N/A';
  const d = new Date(isoString);
  return d.toISOString().split('T')[0]; // YYYY-MM-DD
};
