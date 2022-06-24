import React, { useEffect, useState } from 'react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend
} from 'chart.js';
import { fetchCoinHistory } from '../api/coingecko';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend);

function PriceChart({ coinId, coinName }) {
  const [chartData, setChartData] = useState(null);
  const [days, setDays] = useState(7);

  useEffect(() => {
    if (!coinId) {
      return;
    }

    let isMounted = true;

    fetchCoinHistory(coinId, days).then((history) => {
      if (!isMounted) {
        return;
      }

      const prices = history.prices || [];

      setChartData({
        labels: prices.map((point) => new Date(point[0]).toLocaleDateString()),
        datasets: [
          {
            label: `${coinName} Price (USD)`,
            data: prices.map((point) => point[1]),
            borderColor: '#6366f1',
            backgroundColor: 'rgba(99, 102, 241, 0.2)',
            tension: 0.2
          }
        ]
      });
    });

    return () => {
      isMounted = false;
    };
  }, [coinId, coinName, days]);

  if (!coinId) {
    return <p className="empty-message">Select a coin from your holdings to view its price chart</p>;
  }

  return (
    <div className="price-chart">
      <div className="chart-controls">
        <select value={days} onChange={(event) => setDays(Number(event.target.value))}>
          <option value={1}>24 hours</option>
          <option value={7}>7 days</option>
          <option value={30}>30 days</option>
          <option value={90}>90 days</option>
        </select>
      </div>
      {chartData ? <Line data={chartData} /> : <p>Loading chart...</p>}
    </div>
  );
}

export default PriceChart;

// WIP
