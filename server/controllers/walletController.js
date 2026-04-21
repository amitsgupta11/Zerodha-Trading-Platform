const User = require("../models/User");

// GET /api/wallet
const getWallet = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select("walletBalance investedAmount name email");
    res.json({
      walletBalance: user.walletBalance,
      investedAmount: user.investedAmount,
      name: user.name,
      email: user.email,
    });
  } catch (err) {
    res.status(500).json({ message: "Error fetching wallet" });
  }
};

// POST /api/wallet/add
const addFunds = async (req, res) => {
  try {
    const { amount } = req.body;
    if (!amount || amount <= 0 || amount > 1000000)
      return res.status(400).json({ message: "Invalid amount. Min ₹1, Max ₹10,00,000" });

    const user = await User.findById(req.user._id);
    user.walletBalance = parseFloat((user.walletBalance + Number(amount)).toFixed(2));
    await user.save();

    res.json({ message: `₹${amount} added successfully`, walletBalance: user.walletBalance });
  } catch (err) {
    res.status(500).json({ message: "Error adding funds" });
  }
};

module.exports = { getWallet, addFunds };
