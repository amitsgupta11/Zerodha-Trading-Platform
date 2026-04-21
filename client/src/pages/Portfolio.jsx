import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import TradeModal from "../components/TradeModal";
import api from "../api/axios";
import toast from "react-hot-toast";

export default function Portfolio() {
  const [portfolio, setPortfolio] = useState(null);
  const [wallet, setWallet] = useState(null);
  const [selectedStock, setSelectedStock] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchPortfolio = async () => {
    try {
      const [pRes, wRes] = await Promise.all([api.get("/portfolio"), api.get("/wallet")]);
      setPortfolio(pRes.data);
      setWallet(wRes.data);
    } catch {
      toast.error("Failed to load portfolio");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPortfolio();
  }, []);

  const summary = portfolio?.summary;

  return (
    <div className="min-h-screen bg-[#0f0f0f]">
      <Navbar walletBalance={wallet?.walletBalance} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        <h1 className="text-white text-xl font-semibold mb-5">Portfolio</h1>

        {/* Summary Cards */}
        {summary && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
            {[
              { label: "Total Invested", value: `₹${summary.totalInvested.toLocaleString("en-IN", { maximumFractionDigits: 0 })}`, color: "text-white" },
              { label: "Current Value", value: `₹${summary.totalCurrentValue.toLocaleString("en-IN", { maximumFractionDigits: 0 })}`, color: "text-white" },
              { label: "Total P&L", value: `${summary.totalPnl >= 0 ? "+" : ""}₹${summary.totalPnl.toLocaleString("en-IN", { maximumFractionDigits: 0 })}`, color: summary.totalPnl >= 0 ? "text-[#28a745]" : "text-[#ef5350]" },
              { label: "Returns", value: `${summary.totalPnlPercent >= 0 ? "+" : ""}${summary.totalPnlPercent.toFixed(2)}%`, color: summary.totalPnlPercent >= 0 ? "text-[#28a745]" : "text-[#ef5350]" },
            ].map(({ label, value, color }) => (
              <div key={label} className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl p-4">
                <p className="text-gray-500 text-xs uppercase tracking-wider mb-1">{label}</p>
                <p className={`${color} text-lg font-semibold`}>{value}</p>
              </div>
            ))}
          </div>
        )}

        {loading ? (
          <div className="text-center py-16 text-gray-500">Loading portfolio...</div>
        ) : !portfolio?.holdings?.length ? (
          <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl p-16 text-center">
            <p className="text-gray-400 text-base mb-2">No holdings yet</p>
            <p className="text-gray-600 text-sm">Go to Dashboard and buy your first stock!</p>
          </div>
        ) : (
          <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl overflow-hidden">
            <div className="grid grid-cols-12 px-4 py-2.5 border-b border-[#2a2a2a]">
              {["Company", "Qty", "Avg Price", "LTP", "P&L", "Action"].map((h, i) => (
                <div key={h} className={`${[4,1,2,2,2,1][i] === 1 ? "col-span-1" : `col-span-${[4,1,2,2,2,1][i]}`} text-gray-500 text-xs uppercase tracking-wider ${i > 0 ? "text-right" : ""}`}>{h}</div>
              ))}
            </div>
            <div className="divide-y divide-[#2a2a2a]">
              {portfolio.holdings.map((h) => (
                <div key={h._id} className="grid grid-cols-12 px-4 py-3.5 hover:bg-[#252525] transition-colors items-center">
                  <div className="col-span-4">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 bg-[#28a745]/15 rounded-lg flex items-center justify-center flex-shrink-0">
                        <span className="text-[#28a745] text-[10px] font-bold">{h.symbol.slice(0, 2)}</span>
                      </div>
                      <div>
                        <p className="text-white text-sm font-medium">{h.symbol}</p>
                        <p className="text-gray-500 text-xs">{h.sector}</p>
                      </div>
                    </div>
                  </div>
                  <div className="col-span-1 text-right">
                    <span className="text-gray-300 text-sm">{h.quantity}</span>
                  </div>
                  <div className="col-span-2 text-right">
                    <span className="text-gray-300 text-sm">₹{h.avgBuyPrice.toFixed(2)}</span>
                  </div>
                  <div className="col-span-2 text-right">
                    <span className="text-white text-sm font-medium">₹{h.currentPrice.toFixed(2)}</span>
                  </div>
                  <div className="col-span-2 text-right">
                    <span className={`text-sm font-medium ${h.pnl >= 0 ? "text-[#28a745]" : "text-[#ef5350]"}`}>
                      {h.pnl >= 0 ? "+" : ""}₹{h.pnl.toFixed(0)}
                    </span>
                    <p className={`text-xs ${h.pnlPercent >= 0 ? "text-[#28a745]" : "text-[#ef5350]"}`}>
                      {h.pnlPercent >= 0 ? "+" : ""}{h.pnlPercent.toFixed(2)}%
                    </p>
                  </div>
                  <div className="col-span-1 text-right">
                    <button
                      onClick={() => setSelectedStock({ symbol: h.symbol, name: h.companyName, currentPrice: h.currentPrice })}
                      className="bg-[#ef5350]/15 hover:bg-[#ef5350]/25 text-[#ef5350] px-2 py-1.5 rounded text-xs font-medium transition-colors"
                    >
                      Sell
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {selectedStock && (
        <TradeModal
          stock={selectedStock}
          onClose={() => setSelectedStock(null)}
          onSuccess={() => { setSelectedStock(null); fetchPortfolio(); }}
        />
      )}
    </div>
  );
}
