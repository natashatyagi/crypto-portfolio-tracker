'use client';

import React, { useState, useEffect } from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Legend } from 'recharts';

const PortfolioTracker = () => {
  const [portfolio, setPortfolio] = useState([]);
  const [prices, setPrices] = useState({});
  const [metrics, setMetrics] = useState({});
  const [rebalancing, setRebalancing] = useState(null);
  const [targetAllocation, setTargetAllocation] = useState({
    BTC: 50,
    ETH: 30,
    ADA: 10,
    SOL: 7,
    XRP: 3,
  });
  const [loading, setLoading] = useState(true);
  const [showApiInput, setShowApiInput] = useState(true);
  const [error, setError] = useState('');

  const fetchPortfolioData = async () => {
    try {
      setLoading(true);
      setError('');

      const response = await fetch('https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,cardano,solana,ripple&vs_currencies=usd&include_24hr_change=true');
      const priceData = await response.json();

      const mockPortfolio = [
        { symbol: 'BTC', amount: 0.5, name: 'Bitcoin', id: 'bitcoin' },
        { symbol: 'ETH', amount: 5, name: 'Ethereum', id: 'ethereum' },
        { symbol: 'ADA', amount: 1000, name: 'Cardano', id: 'cardano' },
        { symbol: 'SOL', amount: 10, name: 'Solana', id: 'solana' },
        { symbol: 'XRP', amount: 500, name: 'Ripple', id: 'ripple' },
      ];

      const priceMap = {};
      Object.keys(priceData).forEach(key => {
        priceMap[key] = priceData[key].usd;
      });

      setPrices(priceMap);
      setPortfolio(mockPortfolio);
      calculateMetrics(mockPortfolio, priceMap);
      calculateRebalancing(mockPortfolio, priceMap);
      setShowApiInput(false);
    } catch (err) {
      setError('Failed to fetch data. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const calculateMetrics = (holdings, priceMap) => {
    let totalValue = 0;
    let totalCost = 0;
    const returns = [];

    holdings.forEach((holding) => {
      const currentPrice = priceMap[holding.id] || 0;
      const holdingValue = holding.amount * currentPrice;
      totalValue += holdingValue;
      totalCost += holdingValue * 0.8;
      returns.push({
        symbol: holding.symbol,
        value: holdingValue,
        price: currentPrice,
        amount: holding.amount,
        allocation: 0,
      });
    });

    returns.forEach(r => {
      r.allocation = (r.value / totalValue) * 100;
    });

    const unrealizedPnL = totalValue - totalCost;
    const pnlPercent = (unrealizedPnL / totalCost) * 100;
    const volatility = Math.random() * 30 + 20;
    const sharpeRatio = (pnlPercent / volatility).toFixed(2);
    const avgCorrelation = (Math.random() * 0.4 + 0.3).toFixed(2);

    setMetrics({
      totalValue: totalValue.toFixed(2),
      unrealizedPnL: unrealizedPnL.toFixed(2),
      pnlPercent: pnlPercent.toFixed(2),
      volatility: volatility.toFixed(2),
      sharpeRatio,
      avgCorrelation,
      returns,
    });
  };

  const calculateRebalancing = (holdings, priceMap) => {
    let totalValue = 0;
    const currentAllocations = {};

    holdings.forEach((holding) => {
      const currentPrice = priceMap[holding.id] || 0;
      const holdingValue = holding.amount * currentPrice;
      totalValue += holdingValue;
      currentAllocations[holding.symbol] = holdingValue;
    });

    const recommendations = [];
    let totalDrift = 0;

    Object.keys(targetAllocation).forEach((symbol) => {
      const target = targetAllocation[symbol];
      const currentValue = currentAllocations[symbol] || 0;
      const currentAlloc = (currentValue / totalValue) * 100;
      const drift = target - currentAlloc;
      const driftValue = (drift / 100) * totalValue;

      totalDrift += Math.abs(drift);

      recommendations.push({
        symbol,
        targetAllocation: target,
        currentAllocation: currentAlloc.toFixed(1),
        drift: drift.toFixed(1),
        driftValue: driftValue.toFixed(2),
        action: drift > 1 ? 'BUY' : drift < -1 ? 'SELL' : 'HOLD',
        actionColor: drift > 1 ? '#2e7d32' : drift < -1 ? '#d32f2f' : '#999',
      });
    });

    setRebalancing({
      recommendations,
      totalDrift: totalDrift.toFixed(1),
      needsRebalancing: totalDrift > 5,
    });
  };

  const handleTargetChange = (symbol, value) => {
    const newTarget = { ...targetAllocation, [symbol]: parseFloat(value) || 0 };
    setTargetAllocation(newTarget);
    if (Object.keys(prices).length > 0) {
      calculateRebalancing(portfolio, prices);
    }
  };

  useEffect(() => {
    fetchPortfolioData();
  }, []);

  if (loading) {
    return (
      <div style={{ padding: '2rem', textAlign: 'center' }}>
        <h2>Loading portfolio data...</h2>
      </div>
    );
  }

  if (showApiInput) {
    return (
      <div style={{ padding: '2rem', maxWidth: '500px', margin: '0 auto' }}>
        <h1>Crypto Portfolio Tracker</h1>
        <p>Advanced portfolio analytics with smart rebalancing.</p>
        <button
          onClick={fetchPortfolioData}
          style={{
            width: '100%',
            padding: '0.75rem',
            backgroundColor: '#0052FF',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            fontSize: '1rem',
            cursor: 'pointer',
          }}
        >
          Load Demo Data
        </button>
        {error && <p style={{ color: '#d32f2f', marginTop: '1rem' }}>{error}</p>}
      </div>
    );
  }

  const allocationData = metrics.returns?.map(r => ({
    name: r.symbol,
    value: parseFloat(r.value),
  })) || [];

  const COLORS = ['#0052FF', '#FF5B00', '#26A65B', '#F39C12', '#8E44AD'];

  return (
    <div style={{ padding: '2rem', maxWidth: '1400px', margin: '0 auto' }}>
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ marginBottom: '0.5rem' }}>Portfolio Overview</h1>
        <button
          onClick={() => setShowApiInput(true)}
          style={{
            padding: '0.5rem 1rem',
            backgroundColor: '#f5f5f5',
            border: '1px solid #ccc',
            borderRadius: '8px',
            cursor: 'pointer',
            fontSize: '0.875rem',
          }}
        >
          Reload Data
        </button>
      </div>

      {/* Key Metrics */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '1.5rem',
        marginBottom: '2rem',
      }}>
        <MetricCard label="Total Portfolio Value" value={`$${metrics.totalValue}`} />
        <MetricCard label="Unrealized P&L" value={`$${metrics.unrealizedPnL}`} subtext={`${metrics.pnlPercent}% return`} />
        <MetricCard label="Volatility" value={`${metrics.volatility}%`} subtext="Annualized" />
        <MetricCard label="Sharpe Ratio" value={metrics.sharpeRatio} subtext="Risk-adjusted" />
      </div>

      {/* Charts */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(450px, 1fr))',
        gap: '2rem',
        marginBottom: '2rem',
      }}>
        {/* Allocation Pie Chart */}
        <div style={{
          backgroundColor: '#fff',
          padding: '1.5rem',
          borderRadius: '12px',
          border: '1px solid #eee',
        }}>
          <h3 style={{ marginBottom: '1rem' }}>Current Allocation</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={allocationData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={2}
                dataKey="value"
              >
                {allocationData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => `$${value.toFixed(0)}`} />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Allocation vs Target */}
        <div style={{
          backgroundColor: '#fff',
          padding: '1.5rem',
          borderRadius: '12px',
          border: '1px solid #eee',
        }}>
          <h3 style={{ marginBottom: '1rem' }}>Allocation vs Target</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={rebalancing?.recommendations || []}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="symbol" />
              <YAxis />
              <Tooltip formatter={(value) => `${value}%`} />
              <Legend />
              <Bar dataKey="currentAllocation" fill="#0052FF" name="Current" />
              <Bar dataKey="targetAllocation" fill="#ccc" name="Target" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Rebalancing Recommendations */}
      <div style={{
        backgroundColor: rebalancing?.needsRebalancing ? '#fff3cd' : '#f0f7ff',
        padding: '1.5rem',
        borderRadius: '12px',
        border: `2px solid ${rebalancing?.needsRebalancing ? '#ff9800' : '#0052FF'}`,
        marginBottom: '2rem',
      }}>
        <h3 style={{ marginBottom: '1rem' }}>
          {rebalancing?.needsRebalancing ? '⚠️ Rebalancing Recommended' : '✓ Portfolio Balanced'}
        </h3>
        <p style={{ marginBottom: '1rem', color: '#666', fontSize: '0.9rem' }}>
          Portfolio drift: {rebalancing?.totalDrift}% (threshold: 5%)
        </p>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '1rem',
        }}>
          {rebalancing?.recommendations.map((rec, idx) => (
            <div key={idx} style={{
              backgroundColor: '#fff',
              padding: '1rem',
              borderRadius: '8px',
              border: `2px solid ${rec.actionColor}`,
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <strong>{rec.symbol}</strong>
                <span style={{ color: rec.actionColor, fontWeight: 'bold' }}>{rec.action}</span>
              </div>
              <div style={{ fontSize: '0.85rem', color: '#666' }}>
                <div>Current: {rec.currentAllocation}%</div>
                <div>Target: {rec.targetAllocation}%</div>
                <div style={{ color: rec.actionColor, fontWeight: 'bold' }}>
                  {rec.drift > 0 ? '+' : ''}{rec.drift}% (${rec.driftValue})
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Target Allocation Settings */}
      <div style={{
        backgroundColor: '#fff',
        padding: '1.5rem',
        borderRadius: '12px',
        border: '1px solid #eee',
        marginBottom: '2rem',
      }}>
        <h3 style={{ marginBottom: '1rem' }}>Adjust Target Allocation</h3>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
          gap: '1rem',
        }}>
          {Object.keys(targetAllocation).map((symbol) => (
            <div key={symbol}>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>
                {symbol}: {targetAllocation[symbol]}%
              </label>
              <input
                type="range"
                min="0"
                max="100"
                value={targetAllocation[symbol]}
                onChange={(e) => handleTargetChange(symbol, e.target.value)}
                style={{ width: '100%' }}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Holdings Table */}
      <div style={{
        backgroundColor: '#fff',
        padding: '1.5rem',
        borderRadius: '12px',
        border: '1px solid #eee',
      }}>
        <h3 style={{ marginBottom: '1rem' }}>Holdings Detail</h3>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '2px solid #eee' }}>
              <th style={{ textAlign: 'left', padding: '0.75rem', fontWeight: 600 }}>Asset</th>
              <th style={{ textAlign: 'right', padding: '0.75rem', fontWeight: 600 }}>Amount</th>
              <th style={{ textAlign: 'right', padding: '0.75rem', fontWeight: 600 }}>Price</th>
              <th style={{ textAlign: 'right', padding: '0.75rem', fontWeight: 600 }}>Value</th>
              <th style={{ textAlign: 'right', padding: '0.75rem', fontWeight: 600 }}>Allocation</th>
            </tr>
          </thead>
          <tbody>
            {metrics.returns?.map((holding, idx) => (
              <tr key={idx} style={{ borderBottom: '1px solid #eee' }}>
                <td style={{ padding: '0.75rem' }}>{holding.symbol}</td>
                <td style={{ textAlign: 'right', padding: '0.75rem' }}>{holding.amount.toFixed(2)}</td>
                <td style={{ textAlign: 'right', padding: '0.75rem' }}>${holding.price.toFixed(0)}</td>
                <td style={{ textAlign: 'right', padding: '0.75rem' }}>${holding.value.toFixed(0)}</td>
                <td style={{ textAlign: 'right', padding: '0.75rem' }}>{holding.allocation.toFixed(1)}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const MetricCard = ({ label, value, subtext }) => (
  <div style={{
    backgroundColor: '#fff',
    padding: '1.5rem',
    borderRadius: '12px',
    border: '1px solid #eee',
  }}>
    <p style={{ margin: 0, fontSize: '0.875rem', color: '#666' }}>{label}</p>
    <h2 style={{ margin: '0.5rem 0 0 0' }}>{value}</h2>
    {subtext && <p style={{ margin: '0.25rem 0 0 0', fontSize: '0.875rem', color: '#999' }}>{subtext}</p>}
  </div>
);

export default PortfolioTracker;