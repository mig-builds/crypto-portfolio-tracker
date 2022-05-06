import React from 'react';
import { formatCurrency, formatPercent } from '../utils/formatting';

function TopCoinsList({ coins, onSelect }) {
  return (
    <div className="top-coins-list">
      <h3>Top Coins by Market Cap</h3>
      <ul>
        {coins.map((coin) => (
          <li key={coin.id} onClick={() => onSelect(coin.id, coin.name)}>
            <img src={coin.image} alt={coin.name} />
            <span className="coin-name">{coin.name}</span>
            <span>{formatCurrency(coin.current_price)}</span>
            <span className={coin.price_change_percentage_24h >= 0 ? 'positive' : 'negative'}>
              {formatPercent(coin.price_change_percentage_24h)}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TopCoinsList;

// polish
