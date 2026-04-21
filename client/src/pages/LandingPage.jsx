import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
 
const TICKERS = [
  { sym: "RELIANCE", price: "2,456.75", chg: "+1.24%", up: true },
  { sym: "TCS", price: "3,789.50", chg: "+0.87%", up: true },
  { sym: "HDFCBANK", price: "1,678.25", chg: "-0.43%", up: false },
  { sym: "INFY", price: "1,456.80", chg: "+2.10%", up: true },
  { sym: "SBIN", price: "623.15", chg: "-0.67%", up: false },
  { sym: "BAJFINANCE", price: "7,234.60", chg: "+1.55%", up: true },
  { sym: "WIPRO", price: "467.30", chg: "+0.92%", up: true },
  { sym: "MARUTI", price: "11,234.50", chg: "-0.31%", up: false },
];
 
const FEATURES = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#387ed1" strokeWidth="2">
        <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
        <polyline points="16 7 22 7 22 13" />
      </svg>
    ),
    title: "Live Price Simulation",
    desc: "Real-time NSE stock prices updated every 15 seconds with realistic market fluctuations.",
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#387ed1" strokeWidth="2">
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <line x1="8" y1="21" x2="16" y2="21" />
        <line x1="12" y1="17" x2="12" y2="21" />
      </svg>
    ),
    title: "Smart Portfolio",
    desc: "Track all holdings with live P&L, average buy price and sector-wise breakdown.",
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#387ed1" strokeWidth="2">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
    title: "Secure & Fast",
    desc: "JWT authentication, bcrypt encryption, and instant trade execution.",
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#387ed1" strokeWidth="2">
        <circle cx="12" cy="12" r="10" />
        <line x1="12" y1="8" x2="12" y2="12" />
        <line x1="12" y1="16" x2="12.01" y2="16" />
      </svg>
    ),
    title: "₹1 Lakh Virtual Money",
    desc: "Start trading immediately with ₹1,00,000 virtual balance — no real money needed.",
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#387ed1" strokeWidth="2">
        <line x1="8" y1="6" x2="21" y2="6" />
        <line x1="8" y1="12" x2="21" y2="12" />
        <line x1="8" y1="18" x2="21" y2="18" />
        <line x1="3" y1="6" x2="3.01" y2="6" />
        <line x1="3" y1="12" x2="3.01" y2="12" />
        <line x1="3" y1="18" x2="3.01" y2="18" />
      </svg>
    ),
    title: "Order History",
    desc: "Complete transaction log with buy/sell filter, timestamps and trade amounts.",
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#387ed1" strokeWidth="2">
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
      </svg>
    ),
    title: "25+ NSE Stocks",
    desc: "RELIANCE, TCS, HDFC, INFY and 21 more blue-chip stocks to trade.",
  },
];
 
const STEPS = [
  { num: "01", title: "Create Account", desc: "Sign up in 30 seconds — name, email, password." },
  { num: "02", title: "Get ₹1L Balance", desc: "Instant virtual wallet credited on signup." },
  { num: "03", title: "Buy Stocks", desc: "Search any stock, enter quantity, click Buy." },
  { num: "04", title: "Track & Sell", desc: "Monitor P&L in Portfolio, sell anytime." },
];
 
export default function LandingPage() {
  const [tickerOffset, setTickerOffset] = useState(0);
 
  useEffect(() => {
    const interval = setInterval(() => {
      setTickerOffset((prev) => (prev - 1) % (TICKERS.length * 160));
    }, 30);
    return () => clearInterval(interval);
  }, []);
 
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white overflow-x-hidden">
 
      {/* Navbar */}
      <nav className="flex items-center justify-between px-6 md:px-12 py-4 border-b border-[#1a1a1a] sticky top-0 bg-[#0a0a0a]/95 backdrop-blur-sm z-50">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 bg-[#387ed1] rounded-full flex items-center justify-center font-bold text-sm">Z</div>
          <span className="text-lg font-semibold tracking-wide">Zerodha</span>
        </div>
        <div className="flex items-center gap-3">
          <Link to="/login" className="px-4 py-2 text-sm text-gray-400 border border-[#2a2a2a] rounded-lg hover:border-[#387ed1] hover:text-[#387ed1] transition-all">
            Login
          </Link>
          <Link to="/register" className="px-4 py-2 text-sm font-medium bg-[#387ed1] hover:bg-[#2d6ab5] text-white rounded-lg transition-colors">
            Open Account
          </Link>
        </div>
      </nav>
 
      {/* Ticker */}
      <div className="bg-[#0f0f0f] border-b border-[#1a1a1a] py-2.5 overflow-hidden">
        <div className="flex gap-8 whitespace-nowrap">
          {[...TICKERS, ...TICKERS].map((t, i) => (
            <div key={i} className="inline-flex items-center gap-2 flex-shrink-0">
              <span className="text-xs font-semibold text-white">{t.sym}</span>
              <span className="text-xs text-gray-500">₹{t.price}</span>
              <span className={`text-[11px] px-1.5 py-0.5 rounded font-medium ${t.up ? "bg-[#28a745]/15 text-[#28a745]" : "bg-[#ef5350]/15 text-[#ef5350]"}`}>
                {t.chg}
              </span>
            </div>
          ))}
        </div>
      </div>
 
      {/* Hero */}
      <section className="px-6 md:px-12 pt-20 pb-16 text-center max-w-4xl mx-auto">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#387ed1]/10 border border-[#387ed1]/25 rounded-full text-xs text-[#387ed1] mb-8">
          <div className="w-1.5 h-1.5 bg-[#387ed1] rounded-full animate-pulse" />
          Live NSE Market Simulation
        </div>
        <h1 className="text-4xl md:text-6xl font-bold leading-tight tracking-tight mb-6">
          India ka sabse<br />
          <span className="text-[#387ed1]">smart trading</span> platform
        </h1>
        <p className="text-gray-500 text-lg max-w-xl mx-auto mb-10 leading-relaxed">
          Start with ₹1,00,000 virtual money. Buy & sell real NSE stocks,
          track your portfolio live — just like the real market.
        </p>
        <div className="flex items-center justify-center gap-4 flex-wrap">
          <Link to="/register" className="px-8 py-3.5 bg-[#387ed1] hover:bg-[#2d6ab5] text-white font-semibold rounded-xl text-base transition-colors">
            Start Trading Free →
          </Link>
          <Link to="/login" className="px-8 py-3.5 border border-[#2a2a2a] hover:border-[#444] text-gray-400 hover:text-gray-200 rounded-xl text-base transition-all">
            Already have account
          </Link>
        </div>
      </section>
 
      {/* Stats */}
      <section className="px-6 md:px-12 pb-16">
        <div className="max-w-3xl mx-auto grid grid-cols-3 divide-x divide-[#1a1a1a] border border-[#1a1a1a] rounded-2xl overflow-hidden">
          {[
            { num: "₹1,00,000", label: "Virtual Balance" },
            { num: "25+", label: "NSE Stocks" },
            { num: "Live", label: "Price Updates" },
          ].map(({ num, label }) => (
            <div key={label} className="bg-[#0f0f0f] py-8 text-center">
              <div className="text-3xl font-bold text-[#387ed1] mb-1">{num}</div>
              <div className="text-xs text-gray-600 uppercase tracking-widest">{label}</div>
            </div>
          ))}
        </div>
      </section>
 
      {/* Features */}
      <section className="px-6 md:px-12 pb-20">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-bold text-center mb-2">Everything in one place</h2>
          <p className="text-gray-600 text-center text-sm mb-10">Professional trading tools, simple interface</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {FEATURES.map(({ icon, title, desc }) => (
              <div key={title} className="bg-[#0f0f0f] border border-[#1a1a1a] hover:border-[#2a2a2a] rounded-xl p-5 transition-colors">
                <div className="w-10 h-10 bg-[#387ed1]/10 rounded-lg flex items-center justify-center mb-4">
                  {icon}
                </div>
                <h3 className="text-sm font-semibold mb-2">{title}</h3>
                <p className="text-gray-600 text-xs leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
 
      {/* How it works */}
      <section className="px-6 md:px-12 pb-20 bg-[#0f0f0f] py-16">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-center mb-2">Open a Zerodha account</h2>
          <p className="text-gray-600 text-center text-sm mb-12">Account se pehli trade tak — 2 minute mein</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {STEPS.map(({ num, title, desc }) => (
              <div key={num} className="text-center">
                <div className="w-12 h-12 bg-[#387ed1]/10 border border-[#387ed1]/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <span className="text-[#387ed1] font-mono font-bold text-sm">{num}</span>
                </div>
                <h3 className="text-sm font-semibold mb-2">{title}</h3>
                <p className="text-gray-600 text-xs leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
 
      {/* CTA */}
      <section className="px-6 md:px-12 py-20 text-center">
        <div className="max-w-xl mx-auto border border-[#1a1a1a] rounded-2xl p-10 bg-[#0f0f0f]">
          <div className="text-4xl font-bold mb-3">₹1,00,000</div>
          <p className="text-gray-500 text-sm mb-8">Virtual money — free hai, koi risk nahi</p>
          <Link to="/register" className="inline-block px-10 py-4 bg-[#387ed1] hover:bg-[#2d6ab5] text-white font-semibold rounded-xl text-base transition-colors">
            Abhi Account Banao — Free Hai
          </Link>
          <p className="text-gray-700 text-xs mt-4">No credit card • No real money • Instant access</p>
        </div>
      </section>
 
      {/* Footer */}
      <footer className="border-t border-[#1a1a1a] px-6 md:px-12 py-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-[#387ed1] rounded-full flex items-center justify-center text-[10px] font-bold">Z</div>
          <span className="text-sm text-gray-600">Zerodha Clone — MERN Stack Project</span>
        </div>
        <span className="text-xs text-gray-700">Built with React + Node.js + MongoDB</span>
      </footer>
    </div>
  );
}