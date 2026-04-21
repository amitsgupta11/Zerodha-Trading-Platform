const mongoose = require("mongoose");

const portfolioSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    symbol: { type: String, required: true, uppercase: true },
    companyName: { type: String, required: true },
    quantity: { type: Number, required: true, min: 0 },
    avgBuyPrice: { type: Number, required: true },
    totalInvested: { type: Number, required: true },
    sector: { type: String, default: "Equity" },
  },
  { timestamps: true }
);

// Compound index: one entry per user per stock
portfolioSchema.index({ userId: 1, symbol: 1 }, { unique: true });

module.exports = mongoose.model("Portfolio", portfolioSchema);
