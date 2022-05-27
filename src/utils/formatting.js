export function formatCurrency(value) {
  if (value === null || value === undefined) {
    return '-';
  }

  return value.toLocaleString('en-US', { style: 'currency', currency: 'USD' });
}

export function formatPercent(value) {
  if (value === null || value === undefined) {
    return '-';
  }

  const sign = value >= 0 ? '+' : '';
  return `${sign}${value.toFixed(2)}%`;
}

// cleanup
