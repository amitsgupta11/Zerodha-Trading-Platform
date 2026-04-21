const Portfolio = require("../models/Portfolio");
const { STOCKS } = require("./stockController");

const simulateCurrentPrice = (basePrice) => {
  const change = (Math.random() - 0.48) * 0.04;
  return parseFloat((basePrice * (1 + change)).toFixed(2));
};

// GET /api/portfolio
const getPortfolio = async (req, res) => {
  try {
    const holdings = await Portfolio.find({ userId: req.user._id });

    const enriched = holdings.map((h) => {
      const stockData = STOCKS.find((s) => s.symbol === h.symbol);
      const currentPrice = stockData ? simulateCurrentPrice(stockData.basePrice) : h.avgBuyPrice;
      const currentValue = parseFloat((currentPrice * h.quantity).toFixed(2));
      const pnl = parseFloat((currentValue - h.totalInvested).toFixed(2));
      const pnlPercent = parseFloat(((pnl / h.totalInvested) * 100).toFixed(2));

      return {
        _id: h._id,
        symbol: h.symbol,
        companyName: h.companyName,
        quantity: h.quantity,
        avgBuyPrice: h.avgBuyPrice,
        totalInvested: h.totalInvested,
        currentPrice,
        currentValue,
        pnl,
        pnlPercent,
        sector: h.sector,
      };
    });

    const totalInvested = enriched.reduce((sum, h) => sum + h.totalInvested, 0);
    const totalCurrentValue = enriched.reduce((sum, h) => sum + h.currentValue, 0);
    const totalPnl = parseFloat((totalCurrentValue - totalInvested).toFixed(2));
    const totalPnlPercent = totalInvested > 0 ? parseFloat(((totalPnl / totalInvested) * 100).toFixed(2)) : 0;

    res.json({
      holdings: enriched,
      summary: {
        totalInvested: parseFloat(totalInvested.toFixed(2)),
        totalCurrentValue: parseFloat(totalCurrentValue.toFixed(2)),
        totalPnl,
        totalPnlPercent,
        totalHoldings: enriched.length,
      },
    });
  } catch (err) {
    res.status(500).json({ message: "Error fetching portfolio" });
  }
};

module.exports = { getPortfolio };
