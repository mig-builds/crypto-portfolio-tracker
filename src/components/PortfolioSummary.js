import React from 'react';
import { formatCurrency, formatPercent } from '../utils/formatting';

function PortfolioSummary({ holdings, marketData }) {
  let totalValue = 0;
  let totalChange24h = 0;

  holdings.forEach((holding) => {
    const market = marketData[holding.id];
    if (market) {
      const value = market.current_price * holding.amount;
      totalValue += value;
      totalChange24h += (value * (market.price_change_percentage_24h || 0)) / 100;
    }
  });

  const changePercent = totalValue > 0 ? (totalChange24h / (totalValue - totalChange24h)) * 100 : 0;

  return (
    <div className="portfolio-summary">
      <div className="summary-box">
        <span>Total Value</span>
        <strong>{formatCurrency(totalValue)}</strong>
      </div>
      <div className="summary-box">
        <span>24h Change</span>
        <strong className={totalChange24h >= 0 ? 'positive' : 'negative'}>
          {formatCurrency(totalChange24h)} ({formatPercent(changePercent)})
        </strong>
      </div>
      <div className="summary-box">
        <span>Assets Tracked</span>
        <strong>{holdings.length}</strong>
      </div>
    </div>
  );
}

export default PortfolioSummary;

// refactor later
