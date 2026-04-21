import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import api from "../api/axios";
import toast from "react-hot-toast";

export default function Orders() {
  const [transactions, setTransactions] = useState([]);
  const [wallet, setWallet] = useState(null);
  const [filter, setFilter] = useState("ALL");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [txRes, wRes] = await Promise.all([api.get("/trade/history"), api.get("/wallet")]);
        setTransactions(txRes.data);
        setWallet(wRes.data);
      } catch {
        toast.error("Failed to load orders");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const filtered = filter === "ALL" ? transactions : transactions.filter((t) => t.type === filter);

  const totalBuy = transactions.filter((t) => t.type === "BUY").reduce((s, t) => s + t.totalAmount, 0);
  const totalSell = transactions.filter((t) => t.type === "SELL").reduce((s, t) => s + t.totalAmount, 0);

  return (
    <div className="min-h-screen bg-[#0f0f0f]">
      <Navbar walletBalance={wallet?.walletBalance} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        <h1 className="text-white text-xl font-semibold mb-5">Order History</h1>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          {[
            { label: "Total Orders", value: transactions.length, color: "text-white" },
            { label: "Total Bought", value: `₹${totalBuy.toLocaleString("en-IN", { maximumFractionDigits: 0 })}`, color: "text-[#28a745]" },
            { label: "Total Sold", value: `₹${totalSell.toLocaleString("en-IN", { maximumFractionDigits: 0 })}`, color: "text-[#ef5350]" },
          ].map(({ label, value, color }) => (
            <div key={label} className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl p-4">
              <p className="text-gray-500 text-xs uppercase tracking-wider mb-1">{label}</p>
              <p className={`${color} text-lg font-semibold`}>{value}</p>
            </div>
          ))}
        </div>

        {/* Filter */}
        <div className="flex gap-2 mb-4">
          {["ALL", "BUY", "SELL"].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                filter === f
                  ? f === "BUY" ? "bg-[#28a745]/20 text-[#28a745] border border-[#28a745]/30"
                    : f === "SELL" ? "bg-[#ef5350]/20 text-[#ef5350] border border-[#ef5350]/30"
                    : "bg-[#387ed1]/20 text-[#387ed1] border border-[#387ed1]/30"
                  : "bg-[#1a1a1a] text-gray-500 border border-[#2a2a2a] hover:border-[#444]"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="text-center py-16 text-gray-500">Loading orders...</div>
        ) : filtered.length === 0 ? (
          <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl p-16 text-center">
            <p className="text-gray-400">No orders found</p>
          </div>
        ) : (
          <div className="space-y-2">
            {filtered.map((tx) => (
              <div key={tx._id} className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl px-4 py-3.5 flex items-center justify-between hover:border-[#333] transition-colors">
                <div className="flex items-center gap-3">
                  <div className={`px-2 py-0.5 rounded text-xs font-medium ${tx.type === "BUY" ? "bg-[#28a745]/20 text-[#28a745]" : "bg-[#ef5350]/20 text-[#ef5350]"}`}>
                    {tx.type}
                  </div>
                  <div>
                    <span className="text-white font-medium text-sm">{tx.symbol}</span>
                    <span className="text-gray-500 text-xs ml-2">{tx.quantity} shares @ ₹{tx.price.toFixed(2)}</span>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`font-semibold text-sm ${tx.type === "BUY" ? "text-[#ef5350]" : "text-[#28a745]"}`}>
                    {tx.type === "BUY" ? "-" : "+"}₹{tx.totalAmount.toLocaleString("en-IN", { maximumFractionDigits: 0 })}
                  </p>
                  <p className="text-gray-600 text-xs">
                    {new Date(tx.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
