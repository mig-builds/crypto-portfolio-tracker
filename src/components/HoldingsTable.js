import React from 'react';
import { formatCurrency, formatPercent } from '../utils/formatting';

function HoldingsTable({ holdings, marketData, onRemove }) {
  if (holdings.length === 0) {
    return <p className="empty-message">No holdings added yet</p>;
  }

  return (
    <table className="holdings-table">
      <thead>
        <tr>
          <th>Coin</th>
          <th>Amount</th>
          <th>Price</th>
          <th>24h</th>
          <th>Value</th>
          <th></th>
        </tr>
      </thead>
      <tbody>
        {holdings.map((holding) => {
          const market = marketData[holding.id];
          const price = market ? market.current_price : null;
          const change = market ? market.price_change_percentage_24h : null;
          const value = price !== null ? price * holding.amount : null;

          return (
            <tr key={holding.id}>
              <td>
                {market && <img src={market.image} alt={holding.name} />}
                {holding.name} ({holding.symbol.toUpperCase()})
              </td>
              <td>{holding.amount}</td>
              <td>{formatCurrency(price)}</td>
              <td className={change >= 0 ? 'positive' : 'negative'}>{formatPercent(change)}</td>
              <td>{formatCurrency(value)}</td>
              <td>
                <button onClick={() => onRemove(holding.id)}>Remove</button>
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}

export default HoldingsTable;

// TODO: revisit
