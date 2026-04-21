import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";

export default function Navbar({ walletBalance }) {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    toast.success("Logged out successfully");
    navigate("/login");
  };

  const navItems = [
    { path: "/dashboard", label: "Dashboard" },
    { path: "/portfolio", label: "Portfolio" },
    { path: "/orders", label: "Orders" },
  ];

  return (
    <nav className="bg-[#1a1a1a] border-b border-[#2a2a2a] px-6 py-0 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between h-14">
        <div className="flex items-center gap-8">
          <Link to="/dashboard" className="flex items-center gap-2">
            <div className="w-7 h-7 bg-[#387ed1] rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-xs">Z</span>
            </div>
            <span className="text-white font-semibold text-base tracking-wide">Zerodha</span>
          </Link>
          <div className="flex items-center gap-1">
            {navItems.map(({ path, label }) => (
              <Link
                key={path}
                to={path}
                className={`px-3 py-1.5 rounded text-sm font-medium transition-colors ${
                  location.pathname === path
                    ? "text-[#387ed1] bg-[#387ed1]/10"
                    : "text-gray-400 hover:text-gray-200 hover:bg-[#252525]"
                }`}
              >
                {label}
              </Link>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-4">
          {walletBalance !== undefined && (
            <div className="hidden sm:flex flex-col items-end">
              <span className="text-gray-500 text-[11px] uppercase tracking-wider">Wallet</span>
              <span className="text-white text-sm font-semibold">
                ₹{walletBalance?.toLocaleString("en-IN", { maximumFractionDigits: 2 })}
              </span>
            </div>
          )}
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-[#387ed1]/20 rounded-full flex items-center justify-center">
              <span className="text-[#387ed1] text-xs font-semibold">
                {user?.name?.charAt(0)?.toUpperCase()}
              </span>
            </div>
            <button
              onClick={handleLogout}
              className="text-gray-500 hover:text-gray-300 text-sm transition-colors"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
