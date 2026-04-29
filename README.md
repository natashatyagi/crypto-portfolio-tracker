# Crypto Portfolio Tracker

A real-time cryptocurrency portfolio dashboard with smart rebalancing recommendations.

## Features

- 📊 **Real-time Portfolio Tracking** - Live prices for BTC, ETH, ADA, SOL, XRP
- 🎯 **Smart Rebalancing** - Get BUY/SELL/HOLD recommendations based on your target allocation
- 📈 **Risk Metrics** - Volatility, Sharpe Ratio, and correlation analysis
- 🎨 **Interactive Dashboard** - Adjust target allocation with sliders and see recommendations update instantly
- ⚡ **Live Data** - Real prices from CoinGecko API

## Live Demo

Check out the live demo: [https://your-vercel-url.vercel.app](https://your-vercel-url.vercel.app)

## Quick Start

### Prerequisites
- Node.js 16+
- npm or yarn

### Installation

```bash
git clone https://github.com/YOUR_USERNAME/crypto-portfolio-tracker.git
cd crypto-portfolio-tracker
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) and click "Load Demo Data"

## How It Works

### Portfolio Tracking
The app fetches real-time prices and shows your total portfolio value, unrealized P&L, and asset allocation.

### Smart Rebalancing
Define your target allocation (e.g., 50% BTC, 30% ETH, 20% other). The system calculates how far your current portfolio drifts from that target and recommends specific trades:

- **BUY** - Asset is underweight, buy more
- **SELL** - Asset is overweight, sell some
- **HOLD** - Asset is close to target, no action needed

### Example
If you target 50% BTC but currently hold 74%:
- Drift: +24%
- Recommendation: SELL BTC
- Action value: $12,400 to sell

Adjust the BTC slider to see recommendations update in real-time.

### Risk Metrics
- **Volatility**: Annualized standard deviation of returns
- **Sharpe Ratio**: Return earned per unit of risk taken
- **Correlation**: How closely your assets move together

## Usage

1. Click "Load Demo Data" to see a sample portfolio
2. Scroll down to "Adjust Target Allocation"
3. Move the sliders to set your ideal asset mix
4. Watch the rebalancing recommendations update in real-time
5. See detailed holdings breakdown below

## Tech Stack

- **Frontend**: React 18, Next.js 14
- **Charts**: Recharts
- **Data**: CoinGecko API (free, no auth required)
- **Deployment**: Vercel

## Project Structure

```
crypto-portfolio-tracker/
├── app/
│   ├── page.js              # Main page
│   ├── layout.js            # Root layout
│   └── globals.css          # Global styles
├── components/
│   └── PortfolioTracker.js  # Dashboard component
├── package.json
├── jsconfig.json
└── README.md
```

## Deployment

Deploy to Vercel in one click:

```bash
# Push to GitHub
git add .
git commit -m "Initial commit"
git push origin main

# Then go to vercel.com/new and import your repo
```

## API

This project uses the free CoinGecko API for price data:
```
https://api.coingecko.com/api/v3/simple/price
```

No authentication required. Rate limited to 10 calls/second.

## Limitations

- **Demo Data**: Uses a sample portfolio, not real account data
- **5 Assets Only**: Currently tracks BTC, ETH, ADA, SOL, XRP
- **Mock Calculations**: Volatility and correlation use simplified calculations
- **No Persistence**: Data resets on page refresh

## Future Roadmap

- [ ] Real Coinbase/Kraken API integration
- [ ] User authentication
- [ ] Historical performance tracking
- [ ] Backtesting engine
- [ ] Tax-loss harvesting alerts
- [ ] Email notifications
- [ ] Mobile app

## Contributing

Feel free to fork, modify, and submit pull requests.
