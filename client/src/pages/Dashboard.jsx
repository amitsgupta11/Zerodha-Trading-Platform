import { useState, useEffect, useCallback } from "react";
import Navbar from "../components/Navbar";
import TradeModal from "../components/TradeModal";
import api from "../api/axios";
import toast from "react-hot-toast";

export default function Dashboard() {
  const [stocks, setStocks] = useState([]);
  const [wallet, setWallet] = useState(null);
  const [search, setSearch] = useState("");
  const [selectedStock, setSelectedStock] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchData = useCallback(async () => {
    try {
      const [stocksRes, walletRes] = await Promise.all([
        api.get(`/stocks${search ? `?search=${search}` : ""}`),
        api.get("/wallet"),
      ]);
      setStocks(stocksRes.data);
      setWallet(walletRes.data);
    } catch {
      toast.error("Failed to load data");
    } finally {
      setLoading(false);
    }
  }, [search]);

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 15000); // refresh every 15s
    return () => clearInterval(interval);
  }, [fetchData]);

  const handleTradeSuccess = (newBalance) => {
    setWallet((prev) => ({ ...prev, walletBalance: newBalance }));
  };

  return (
    <div className="min-h-screen bg-[#0f0f0f]">
      <Navbar walletBalance={wallet?.walletBalance} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">

        {/* Stats Row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
          {[
            { label: "Wallet Balance", value: `₹${wallet?.walletBalance?.toLocaleString("en-IN", { maximumFractionDigits: 0 }) || "—"}`, color: "text-white" },
            { label: "Invested", value: `₹${wallet?.investedAmount?.toLocaleString("en-IN", { maximumFractionDigits: 0 }) || "0"}`, color: "text-yellow-400" },
            { label: "Stocks Available", value: stocks.length, color: "text-[#387ed1]" },
            { label: "Market Status", value: "Live", color: "text-[#28a745]" },
          ].map(({ label, value, color }) => (
            <div key={label} className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl p-4">
              <p className="text-gray-500 text-xs uppercase tracking-wider mb-1">{label}</p>
              <p className={`${color} text-lg font-semibold`}>{value}</p>
            </div>
          ))}
        </div>

        {/* Search */}
        <div className="relative mb-4">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 text-sm">🔍</span>
          <input
            type="text"
            placeholder="Search stocks — TCS, Reliance, HDFC..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl pl-9 pr-4 py-3 text-white text-sm focus:outline-none focus:border-[#387ed1] transition-colors"
          />
        </div>

        {/* Stocks Table */}
        <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl overflow-hidden">
          <div className="grid grid-cols-12 px-4 py-2.5 border-b border-[#2a2a2a]">
            <div className="col-span-4 text-gray-500 text-xs uppercase tracking-wider">Company</div>
            <div className="col-span-2 text-gray-500 text-xs uppercase tracking-wider text-right">Price</div>
            <div className="col-span-2 text-gray-500 text-xs uppercase tracking-wider text-right">Change</div>
            <div className="col-span-2 text-gray-500 text-xs uppercase tracking-wider text-right hidden sm:block">Volume</div>
            <div className="col-span-2 text-gray-500 text-xs uppercase tracking-wider text-right">Action</div>
          </div>

          {loading ? (
            <div className="text-center py-16 text-gray-500">Loading stocks...</div>
          ) : stocks.length === 0 ? (
            <div className="text-center py-16 text-gray-500">No stocks found</div>
          ) : (
            <div className="divide-y divide-[#2a2a2a]">
              {stocks.map((stock) => (
                <div key={stock.symbol} className="grid grid-cols-12 px-4 py-3 hover:bg-[#252525] transition-colors items-center">
                  <div className="col-span-4">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 bg-[#387ed1]/15 rounded-lg flex items-center justify-center flex-shrink-0">
                        <span className="text-[#387ed1] text-[10px] font-bold">{stock.symbol.slice(0, 2)}</span>
                      </div>
                      <div className="min-w-0">
                        <p className="text-white text-sm font-medium">{stock.symbol}</p>
                        <p className="text-gray-500 text-xs truncate">{stock.sector}</p>
                      </div>
                    </div>
                  </div>
                  <div className="col-span-2 text-right">
                    <span className="text-white text-sm font-medium">
                      ₹{stock.currentPrice?.toLocaleString("en-IN")}
                    </span>
                  </div>
                  <div className="col-span-2 text-right">
                    <span className={`text-sm font-medium ${stock.changePercent >= 0 ? "text-[#28a745]" : "text-[#ef5350]"}`}>
                      {stock.changePercent >= 0 ? "+" : ""}{stock.changePercent?.toFixed(2)}%
                    </span>
                  </div>
                  <div className="col-span-2 text-right hidden sm:block">
                    <span className="text-gray-400 text-xs">{(stock.volume / 1e5).toFixed(1)}L</span>
                  </div>
                  <div className="col-span-2 text-right">
                    <button
                      onClick={() => setSelectedStock(stock)}
                      className="bg-[#387ed1]/15 hover:bg-[#387ed1]/25 text-[#387ed1] px-3 py-1.5 rounded text-xs font-medium transition-colors"
                    >
                      Trade
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {selectedStock && (
        <TradeModal
          stock={selectedStock}
          onClose={() => setSelectedStock(null)}
          onSuccess={handleTradeSuccess}
        />
      )}
    </div>
  );
}
