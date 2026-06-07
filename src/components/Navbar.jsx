import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { isAuthenticated, member, signOut } = useAuth();

  /* Close mobile menu on route change */
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  /* Detect scroll for background blur */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (path) => location.pathname === path;

  const handleSignOut = () => {
    signOut();
  };

  const handleSignIn = () => {
    navigate("/sign-in");
  };

  /* First name for the greeting */
  const firstName = member?.fullName?.split(" ")[0] ?? "Member";

  return (
    <nav
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled || menuOpen
          ? "bg-gray-950/95 backdrop-blur-md border-b border-gray-800/60 shadow-xl shadow-black/20"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* ── Brand ── */}
          <Link to="/" className="flex items-center gap-2.5 group shrink-0">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/30 group-hover:scale-110 transition-transform duration-200">
              <span className="text-white font-black text-sm">M</span>
            </div>
            <span className="text-lg font-bold gradient-text tracking-tight">
              Move-In
            </span>
          </Link>

          {/* ── Desktop links ── */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              to="/register"
              className={`px-5 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${
                isActive("/register")
                  ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/25"
                  : "bg-indigo-600 hover:bg-indigo-700 text-white hover:shadow-lg hover:shadow-indigo-500/25 active:scale-95"
              }`}
            >
              Register
            </Link>

            {isAuthenticated ? (
              <div className="flex items-center gap-3">
                {/* Member chip */}
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-gray-800/70 border border-gray-700/50">
                  <div className="w-5 h-5 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-[10px] font-bold shrink-0">
                    {firstName[0].toUpperCase()}
                  </div>
                  <span className="text-sm text-gray-200 font-medium max-w-[120px] truncate">
                    {firstName}
                  </span>
                </div>
                <button
                  onClick={handleSignOut}
                  className="px-5 py-2 rounded-lg text-sm font-semibold border border-gray-700 text-gray-300 hover:border-red-500/50 hover:text-red-400 hover:bg-red-500/10 transition-all duration-200 active:scale-95"
                >
                  Sign Out
                </button>
              </div>
            ) : (
              <button
                onClick={handleSignIn}
                className={`px-5 py-2 rounded-lg text-sm font-semibold border transition-all duration-200 active:scale-95 ${
                  isActive("/sign-in")
                    ? "border-indigo-500/70 text-indigo-400 bg-indigo-500/10"
                    : "border-gray-700 text-gray-300 hover:border-indigo-500/50 hover:text-white hover:bg-gray-800/60"
                }`}
              >
                Sign In
              </button>
            )}
          </div>

          {/* ── Mobile hamburger ── */}
          <button
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            className="md:hidden p-2 rounded-lg text-gray-400 hover:text-white hover:bg-gray-800/60 transition-colors duration-200"
          >
            {/* Animated hamburger → X */}
            <div className="w-5 flex flex-col gap-[5px]">
              <span
                className={`block h-0.5 rounded-full bg-current transition-all duration-300 origin-center ${
                  menuOpen ? "rotate-45 translate-y-[7px]" : ""
                }`}
              />
              <span
                className={`block h-0.5 rounded-full bg-current transition-all duration-200 ${
                  menuOpen ? "opacity-0 scale-x-0" : ""
                }`}
              />
              <span
                className={`block h-0.5 rounded-full bg-current transition-all duration-300 origin-center ${
                  menuOpen ? "-rotate-45 -translate-y-[7px]" : ""
                }`}
              />
            </div>
          </button>
        </div>
      </div>

      {/* ── Mobile dropdown ── */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          menuOpen ? "max-h-56 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="px-4 pb-4 pt-2 space-y-2.5 border-t border-gray-800/50 bg-gray-950/95 backdrop-blur-md">
          <Link
            to="/register"
            className="flex items-center justify-center w-full px-4 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm transition-colors duration-200"
          >
            Register
          </Link>

          {isAuthenticated ? (
            <>
              <div className="flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-gray-800/60 border border-gray-700/50">
                <div className="w-5 h-5 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-[10px] font-bold shrink-0">
                  {firstName[0].toUpperCase()}
                </div>
                <span className="text-sm text-gray-200 font-medium truncate">{firstName}</span>
              </div>
              <button
                onClick={handleSignOut}
                className="flex items-center justify-center w-full px-4 py-3 rounded-xl border border-gray-700 text-gray-300 font-semibold text-sm hover:bg-red-500/10 hover:border-red-500/50 hover:text-red-400 transition-all duration-200"
              >
                Sign Out
              </button>
            </>
          ) : (
            <button
              onClick={handleSignIn}
              className="flex items-center justify-center w-full px-4 py-3 rounded-xl border border-gray-700 text-gray-300 font-semibold text-sm hover:bg-gray-800/60 hover:text-white transition-all duration-200"
            >
              Sign In
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}
