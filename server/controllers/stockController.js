// Mock stock data with realistic Indian stock market data
const STOCKS = [
  { symbol: "RELIANCE", name: "Reliance Industries Ltd", basePrice: 2456.75, sector: "Energy", exchange: "NSE" },
  { symbol: "TCS", name: "Tata Consultancy Services", basePrice: 3789.50, sector: "IT", exchange: "NSE" },
  { symbol: "HDFCBANK", name: "HDFC Bank Ltd", basePrice: 1678.25, sector: "Banking", exchange: "NSE" },
  { symbol: "INFY", name: "Infosys Ltd", basePrice: 1456.80, sector: "IT", exchange: "NSE" },
  { symbol: "WIPRO", name: "Wipro Ltd", basePrice: 467.30, sector: "IT", exchange: "NSE" },
  { symbol: "ICICIBANK", name: "ICICI Bank Ltd", basePrice: 987.45, sector: "Banking", exchange: "NSE" },
  { symbol: "SBIN", name: "State Bank of India", basePrice: 623.15, sector: "Banking", exchange: "NSE" },
  { symbol: "BAJFINANCE", name: "Bajaj Finance Ltd", basePrice: 7234.60, sector: "Finance", exchange: "NSE" },
  { symbol: "HINDUNILVR", name: "Hindustan Unilever Ltd", basePrice: 2567.90, sector: "FMCG", exchange: "NSE" },
  { symbol: "TATAMOTORS", name: "Tata Motors Ltd", basePrice: 789.25, sector: "Auto", exchange: "NSE" },
  { symbol: "MARUTI", name: "Maruti Suzuki India Ltd", basePrice: 11234.50, sector: "Auto", exchange: "NSE" },
  { symbol: "SUNPHARMA", name: "Sun Pharmaceutical Industries", basePrice: 1234.75, sector: "Pharma", exchange: "NSE" },
  { symbol: "TITAN", name: "Titan Company Ltd", basePrice: 3456.20, sector: "Consumer", exchange: "NSE" },
  { symbol: "ASIANPAINT", name: "Asian Paints Ltd", basePrice: 2789.40, sector: "Paints", exchange: "NSE" },
  { symbol: "ONGC", name: "Oil & Natural Gas Corporation", basePrice: 178.65, sector: "Energy", exchange: "NSE" },
  { symbol: "POWERGRID", name: "Power Grid Corporation", basePrice: 287.30, sector: "Power", exchange: "NSE" },
  { symbol: "ULTRACEMCO", name: "UltraTech Cement Ltd", basePrice: 9876.50, sector: "Cement", exchange: "NSE" },
  { symbol: "NESTLEIND", name: "Nestle India Ltd", basePrice: 23456.75, sector: "FMCG", exchange: "NSE" },
  { symbol: "DRREDDY", name: "Dr. Reddy's Laboratories", basePrice: 5678.90, sector: "Pharma", exchange: "NSE" },
  { symbol: "TECHM", name: "Tech Mahindra Ltd", basePrice: 1345.60, sector: "IT", exchange: "NSE" },
  { symbol: "HCLTECH", name: "HCL Technologies Ltd", basePrice: 1567.80, sector: "IT", exchange: "NSE" },
  { symbol: "AXISBANK", name: "Axis Bank Ltd", basePrice: 1067.45, sector: "Banking", exchange: "NSE" },
  { symbol: "KOTAKBANK", name: "Kotak Mahindra Bank Ltd", basePrice: 1789.30, sector: "Banking", exchange: "NSE" },
  { symbol: "LT", name: "Larsen & Toubro Ltd", basePrice: 3234.75, sector: "Infrastructure", exchange: "NSE" },
  { symbol: "M&M", name: "Mahindra & Mahindra Ltd", basePrice: 1678.50, sector: "Auto", exchange: "NSE" },
];

// Simulate real-time price fluctuation (±2%)
const simulatePrice = (basePrice) => {
  const change = (Math.random() - 0.48) * 0.04; // slight upward bias
  const currentPrice = basePrice * (1 + change);
  const changePercent = change * 100;
  const changeAmount = basePrice * change;
  return {
    currentPrice: parseFloat(currentPrice.toFixed(2)),
    change: parseFloat(changeAmount.toFixed(2)),
    changePercent: parseFloat(changePercent.toFixed(2)),
    high: parseFloat((currentPrice * 1.015).toFixed(2)),
    low: parseFloat((currentPrice * 0.985).toFixed(2)),
    open: parseFloat((basePrice * (1 + (Math.random() - 0.5) * 0.02)).toFixed(2)),
    volume: Math.floor(Math.random() * 5000000) + 500000,
  };
};

// GET /api/stocks
const getAllStocks = (req, res) => {
  try {
    const { search } = req.query;
    let stocks = STOCKS;

    if (search) {
      const q = search.toLowerCase();
      stocks = STOCKS.filter(
        (s) => s.symbol.toLowerCase().includes(q) || s.name.toLowerCase().includes(q) || s.sector.toLowerCase().includes(q)
      );
    }

    const result = stocks.map((stock) => ({
      ...stock,
      ...simulatePrice(stock.basePrice),
    }));

    res.json(result);
  } catch (err) {
    res.status(500).json({ message: "Error fetching stocks" });
  }
};

// GET /api/stocks/:symbol
const getStockBySymbol = (req, res) => {
  try {
    const stock = STOCKS.find(
      (s) => s.symbol.toUpperCase() === req.params.symbol.toUpperCase()
    );
    if (!stock) return res.status(404).json({ message: "Stock not found" });

    // Generate chart data (last 30 days)
    const chartData = [];
    let price = stock.basePrice * 0.85;
    for (let i = 29; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      price = price * (1 + (Math.random() - 0.48) * 0.03);
      chartData.push({
        date: date.toISOString().split("T")[0],
        price: parseFloat(price.toFixed(2)),
      });
    }

    res.json({
      ...stock,
      ...simulatePrice(stock.basePrice),
      chartData,
    });
  } catch (err) {
    res.status(500).json({ message: "Error fetching stock" });
  }
};

module.exports = { getAllStocks, getStockBySymbol, STOCKS };
