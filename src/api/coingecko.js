import axios from 'axios';

const BASE_URL = 'https://api.coingecko.com/api/v3';

export async function fetchCoinList() {
  const response = await axios.get(`${BASE_URL}/coins/list`);
  return response.data;
}

export async function fetchMarketData(coinIds) {
  const response = await axios.get(`${BASE_URL}/coins/markets`, {
    params: {
      vs_currency: 'usd',
      ids: coinIds.join(','),
      order: 'market_cap_desc',
      sparkline: false,
      price_change_percentage: '24h'
    }
  });

  return response.data;
}

export async function fetchTopCoins(limit = 50) {
  const response = await axios.get(`${BASE_URL}/coins/markets`, {
    params: {
      vs_currency: 'usd',
      order: 'market_cap_desc',
      per_page: limit,
      page: 1,
      sparkline: false
    }
  });

  return response.data;
}

export async function fetchCoinHistory(coinId, days) {
  const response = await axios.get(`${BASE_URL}/coins/${coinId}/market_chart`, {
    params: {
      vs_currency: 'usd',
      days
    }
  });

  return response.data;
}

// prep for review
