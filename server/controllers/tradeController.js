const User = require("../models/User");
const Portfolio = require("../models/Portfolio");
const Transaction = require("../models/Transaction");
const { STOCKS } = require("./stockController");

const simulateCurrentPrice = (basePrice) => {
  const change = (Math.random() - 0.48) * 0.04;
  return parseFloat((basePrice * (1 + change)).toFixed(2));
};

// POST /api/trade/buy
const buyStock = async (req, res) => {
  try {
    const { symbol, quantity } = req.body;

    if (!symbol || !quantity || quantity <= 0)
      return res.status(400).json({ message: "Invalid symbol or quantity" });

    const stock = STOCKS.find((s) => s.symbol.toUpperCase() === symbol.toUpperCase());
    if (!stock) return res.status(404).json({ message: "Stock not found" });

    const currentPrice = simulateCurrentPrice(stock.basePrice);
    const totalCost = parseFloat((currentPrice * quantity).toFixed(2));

    const user = await User.findById(req.user._id);
    if (user.walletBalance < totalCost)
      return res.status(400).json({
        message: `Insufficient balance. Required: ₹${totalCost.toLocaleString()}, Available: ₹${user.walletBalance.toLocaleString()}`,
      });

    // Deduct balance
    user.walletBalance = parseFloat((user.walletBalance - totalCost).toFixed(2));
    user.investedAmount = parseFloat((user.investedAmount + totalCost).toFixed(2));
    await user.save();

    // Update portfolio (upsert)
    const existing = await Portfolio.findOne({ userId: req.user._id, symbol: symbol.toUpperCase() });

    if (existing) {
      const newQty = existing.quantity + Number(quantity);
      const newTotalInvested = parseFloat((existing.totalInvested + totalCost).toFixed(2));
      existing.quantity = newQty;
      existing.totalInvested = newTotalInvested;
      existing.avgBuyPrice = parseFloat((newTotalInvested / newQty).toFixed(2));
      await existing.save();
    } else {
      await Portfolio.create({
        userId: req.user._id,
        symbol: symbol.toUpperCase(),
        companyName: stock.name,
        quantity: Number(quantity),
        avgBuyPrice: currentPrice,
        totalInvested: totalCost,
        sector: stock.sector,
      });
    }

    // Record transaction
    await Transaction.create({
      userId: req.user._id,
      symbol: symbol.toUpperCase(),
      companyName: stock.name,
      type: "BUY",
      quantity: Number(quantity),
      price: currentPrice,
      totalAmount: totalCost,
      status: "COMPLETED",
    });

    res.json({
      message: `✅ Successfully bought ${quantity} shares of ${symbol} at ₹${currentPrice}`,
      transaction: { symbol, quantity, price: currentPrice, totalAmount: totalCost },
      newBalance: user.walletBalance,
    });
  } catch (err) {
    res.status(500).json({ message: "Trade failed", error: err.message });
  }
};

// POST /api/trade/sell
const sellStock = async (req, res) => {
  try {
    const { symbol, quantity } = req.body;

    if (!symbol || !quantity || quantity <= 0)
      return res.status(400).json({ message: "Invalid symbol or quantity" });

    const stock = STOCKS.find((s) => s.symbol.toUpperCase() === symbol.toUpperCase());
    if (!stock) return res.status(404).json({ message: "Stock not found" });

    const holding = await Portfolio.findOne({ userId: req.user._id, symbol: symbol.toUpperCase() });
    if (!holding || holding.quantity < quantity)
      return res.status(400).json({
        message: `Insufficient holdings. You have ${holding ? holding.quantity : 0} shares of ${symbol}`,
      });

    const currentPrice = simulateCurrentPrice(stock.basePrice);
    const totalRevenue = parseFloat((currentPrice * quantity).toFixed(2));
    const costBasis = parseFloat((holding.avgBuyPrice * quantity).toFixed(2));
    const profitLoss = parseFloat((totalRevenue - costBasis).toFixed(2));

    // Update portfolio
    holding.quantity -= Number(quantity);
    holding.totalInvested = parseFloat((holding.totalInvested - costBasis).toFixed(2));

    if (holding.quantity === 0) {
      await Portfolio.deleteOne({ _id: holding._id });
    } else {
      await holding.save();
    }

    // Add balance to user
    const user = await User.findById(req.user._id);
    user.walletBalance = parseFloat((user.walletBalance + totalRevenue).toFixed(2));
    user.investedAmount = Math.max(0, parseFloat((user.investedAmount - costBasis).toFixed(2)));
    await user.save();

    // Record transaction
    await Transaction.create({
      userId: req.user._id,
      symbol: symbol.toUpperCase(),
      companyName: stock.name,
      type: "SELL",
      quantity: Number(quantity),
      price: currentPrice,
      totalAmount: totalRevenue,
      status: "COMPLETED",
    });

    res.json({
      message: `✅ Successfully sold ${quantity} shares of ${symbol} at ₹${currentPrice}`,
      transaction: { symbol, quantity, price: currentPrice, totalAmount: totalRevenue },
      profitLoss,
      newBalance: user.walletBalance,
    });
  } catch (err) {
    res.status(500).json({ message: "Trade failed", error: err.message });
  }
};

// GET /api/trade/history
const getTransactionHistory = async (req, res) => {
  try {
    const transactions = await Transaction.find({ userId: req.user._id })
      .sort({ createdAt: -1 })
      .limit(100);
    res.json(transactions);
  } catch (err) {
    res.status(500).json({ message: "Error fetching history" });
  }
};

module.exports = { buyStock, sellStock, getTransactionHistory };
