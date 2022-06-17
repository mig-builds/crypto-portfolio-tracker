import React, { useEffect, useState } from 'react';
import './App.css';
import AddHoldingForm from './components/AddHoldingForm';
import PortfolioSummary from './components/PortfolioSummary';
import HoldingsTable from './components/HoldingsTable';
import PriceChart from './components/PriceChart';
import TopCoinsList from './components/TopCoinsList';
import { fetchCoinList, fetchMarketData, fetchTopCoins } from './api/coingecko';
import { loadHoldings, saveHoldings } from './utils/storage';

function App() {
  const [coinList, setCoinList] = useState([]);
  const [topCoins, setTopCoins] = useState([]);
  const [holdings, setHoldings] = useState(loadHoldings());
  const [marketData, setMarketData] = useState({});
  const [selectedCoin, setSelectedCoin] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchCoinList()
      .then(setCoinList)
      .catch(() => setError('Unable to load coin list'));

    fetchTopCoins(20)
      .then(setTopCoins)
      .catch(() => setError('Unable to load top coins'));
  }, []);

  useEffect(() => {
    if (holdings.length === 0) {
      setMarketData({});
      return;
    }

    fetchMarketData(holdings.map((holding) => holding.id))
      .then((data) => {
        const byId = {};
        data.forEach((coin) => {
          byId[coin.id] = coin;
        });
        setMarketData(byId);
      })
      .catch(() => setError('Unable to load market data for your holdings'));
  }, [holdings]);

  function handleAddHolding(newHolding) {
    const updated = [...holdings.filter((holding) => holding.id !== newHolding.id), newHolding];
    setHoldings(updated);
    saveHoldings(updated);
  }

  function handleRemoveHolding(coinId) {
    const updated = holdings.filter((holding) => holding.id !== coinId);
    setHoldings(updated);
    saveHoldings(updated);
  }

  function handleSelectCoin(coinId, coinName) {
    setSelectedCoin({ id: coinId, name: coinName });
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>Crypto Portfolio Tracker</h1>
      </header>

      {error && <p className="error-message">{error}</p>}

      <AddHoldingForm coinList={coinList} onAdd={handleAddHolding} />

      <PortfolioSummary holdings={holdings} marketData={marketData} />

      <HoldingsTable holdings={holdings} marketData={marketData} onRemove={handleRemoveHolding} />

      <PriceChart coinId={selectedCoin && selectedCoin.id} coinName={selectedCoin && selectedCoin.name} />

      <TopCoinsList coins={topCoins} onSelect={handleSelectCoin} />
    </div>
  );
}

export default App;

// tidy up
