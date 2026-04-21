import { useState } from "react";
import toast from "react-hot-toast";
import api from "../api/axios";

export default function TradeModal({ stock, onClose, onSuccess }) {
  const [type, setType] = useState("BUY");
  const [qty, setQty] = useState(1);
  const [loading, setLoading] = useState(false);

  const total = (stock?.currentPrice * qty).toFixed(2);

  const handleTrade = async () => {
    if (qty < 1) return toast.error("Quantity must be at least 1");
    setLoading(true);
    try {
      const endpoint = type === "BUY" ? "/trade/buy" : "/trade/sell";
      const { data } = await api.post(endpoint, { symbol: stock.symbol, quantity: qty });
      toast.success(data.message);
      onSuccess(data.newBalance);
      onClose();
    } catch (err) {
      toast.error(err.response?.data?.message || "Trade failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 px-4" onClick={onClose}>
      <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl w-full max-w-sm p-6" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-5">
          <div>
            <h3 className="text-white font-semibold text-base">{stock?.symbol}</h3>
            <p className="text-gray-500 text-xs mt-0.5 truncate max-w-[180px]">{stock?.name}</p>
          </div>
          <button onClick={onClose} className="text-gray-500 hover:text-white text-xl leading-none">×</button>
        </div>

        {/* Buy/Sell Toggle */}
        <div className="flex bg-[#252525] rounded-lg p-1 mb-5">
          {["BUY", "SELL"].map((t) => (
            <button
              key={t}
              onClick={() => setType(t)}
              className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${
                type === t
                  ? t === "BUY" ? "bg-[#28a745] text-white" : "bg-[#ef5350] text-white"
                  : "text-gray-500 hover:text-gray-300"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="space-y-4">
          <div className="flex justify-between text-sm">
            <span className="text-gray-400">Market Price</span>
            <span className="text-white font-medium">₹{stock?.currentPrice?.toLocaleString("en-IN")}</span>
          </div>

          <div>
            <label className="block text-gray-400 text-xs mb-2 uppercase tracking-wider">Quantity</label>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setQty(Math.max(1, qty - 1))}
                className="w-8 h-8 bg-[#252525] text-white rounded flex items-center justify-center hover:bg-[#333] text-lg"
              >−</button>
              <input
                type="number"
                min="1"
                value={qty}
                onChange={(e) => setQty(Math.max(1, parseInt(e.target.value) || 1))}
                className="flex-1 bg-[#252525] border border-[#333] rounded px-3 py-2 text-white text-center text-sm focus:outline-none focus:border-[#387ed1]"
              />
              <button
                onClick={() => setQty(qty + 1)}
                className="w-8 h-8 bg-[#252525] text-white rounded flex items-center justify-center hover:bg-[#333] text-lg"
              >+</button>
            </div>
          </div>

          <div className="bg-[#252525] rounded-lg p-3 flex justify-between items-center">
            <span className="text-gray-400 text-sm">Total Amount</span>
            <span className="text-white font-semibold text-base">₹{parseFloat(total).toLocaleString("en-IN")}</span>
          </div>

          <button
            onClick={handleTrade}
            disabled={loading}
            className={`w-full py-3 rounded-lg font-medium text-sm text-white transition-colors disabled:opacity-60 ${
              type === "BUY" ? "bg-[#28a745] hover:bg-[#218838]" : "bg-[#ef5350] hover:bg-[#d93330]"
            }`}
          >
            {loading ? "Processing..." : `${type} ${qty} Share${qty > 1 ? "s" : ""}`}
          </button>
        </div>
      </div>
    </div>
  );
}
