import { useState } from "react";
import { Outlet, Link, useLocation } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";
import { useAuth } from "../context/AuthContext";

export default function Layout() {
  const { theme, toggleTheme } = useTheme();
  const { user, logout } = useAuth();
  const location = useLocation();
  const isDark = theme === "dark";

  // Navigation & Modal States
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [showRightsModal, setShowRightsModal] = useState(false);

  const toggleDrawer = () => setIsDrawerOpen(!isDrawerOpen);
  const closeDrawer = () => setIsDrawerOpen(false);

  const openRightsModal = () => {
    closeDrawer();
    setShowRightsModal(true);
  };

  return (
    <div
      className={`min-h-screen flex flex-col font-sans transition-colors duration-200 ${
        isDark ? "bg-[#04160d] text-white" : "bg-slate-50 text-slate-900"
      }`}
    >
      {/* Top Header Bar */}
      <header
        className={`sticky top-0 z-50 px-4 sm:px-8 py-3.5 border-b backdrop-blur-md transition-colors ${
          isDark
            ? "bg-[#061e14]/90 border-emerald-900/40 text-white"
            : "bg-white/90 border-slate-200 text-slate-900"
        }`}
      >
        <div className="w-full flex items-center justify-between">
          {/* Left Controls: Hamburger Drawer Trigger + Brand Logo */}
          <div className="flex items-center space-x-3">
            <button
              onClick={toggleDrawer}
              aria-label="Open Navigation Drawer"
              className={`p-2 rounded-xl transition flex items-center justify-center ${
                isDark
                  ? "bg-emerald-950/60 hover:bg-emerald-900/80 text-emerald-400 border border-emerald-800/40"
                  : "bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-300"
              }`}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>

            {/* Brand Logo */}
            <Link to="/" onClick={closeDrawer} className="flex items-center space-x-2.5">
              <div className="w-8 h-8 rounded-lg bg-emerald-500 flex items-center justify-center font-black text-white text-xs shadow-md">
                NW
              </div>
              <span className="text-lg font-extrabold tracking-tight">
                Naija<span className="text-emerald-400">Watch</span>
              </span>
            </Link>
          </div>

          {/* User Controls: Theme, User Info & Dynamic Sign Out / Sign In */}
          <div className="flex items-center space-x-3 sm:space-x-4">
            <button
              onClick={toggleTheme}
              className={`px-3 py-1 rounded-full text-xs font-bold border transition ${
                isDark
                  ? "bg-emerald-950/80 border-emerald-700/50 text-emerald-300 hover:bg-emerald-900"
                  : "bg-slate-200 border-slate-300 text-slate-800 hover:bg-slate-300"
              }`}
            >
              {isDark ? "Dark" : "Light"}
            </button>

            {user ? (
              <div className="flex items-center space-x-3">
                <span className="text-xs font-medium opacity-80 hidden sm:inline-block">
                  {user.name || "Peter Alonge"}
                </span>
                <button
                  onClick={logout}
                  className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-red-500/20 text-red-400 hover:bg-red-500/30 border border-red-500/30 transition"
                >
                  Sign Out
                </button>
              </div>
            ) : (
              <Link
                to="/auth"
                className="text-xs font-bold px-3.5 py-1.5 rounded-lg bg-emerald-600 text-white hover:bg-emerald-500 transition shadow-md"
              >
                Sign In
              </Link>
            )}
          </div>
        </div>
      </header>

      {/* Slide-out Navigation Side Drawer */}
      {isDrawerOpen && (
        <div className="fixed inset-0 z-50 flex">
          {/* Backdrop Overlay */}
          <div
            className="fixed inset-0 bg-black/70 backdrop-blur-sm transition-opacity"
            onClick={closeDrawer}
          />

          {/* Drawer Menu Content */}
          <div
            className={`relative w-80 max-w-[85vw] h-full shadow-2xl flex flex-col p-5 z-10 transition-transform ${
              isDark
                ? "bg-[#061e14] border-r border-emerald-900/50 text-white"
                : "bg-white border-r border-slate-200 text-slate-900"
            }`}
          >
            {/* Drawer Header */}
            <div className="flex items-center justify-between pb-4 border-b border-white/10">
              <div className="flex items-center space-x-2.5">
                <div className="w-8 h-8 rounded-lg bg-emerald-500 flex items-center justify-center font-black text-white text-xs">
                  NW
                </div>
                <div>
                  <h3 className="font-extrabold text-sm tracking-tight">
                    Naija<span className="text-emerald-400">Watch</span>
                  </h3>
                  <p className="text-[10px] opacity-60">Civic Safety & Response Network</p>
                </div>
              </div>

              <button
                onClick={closeDrawer}
                className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-white/70 hover:text-white transition"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Quick Citizen Profile Box */}
            <div className="my-4 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center space-x-3">
              <div className="w-9 h-9 rounded-full bg-emerald-500/30 border border-emerald-400 flex items-center justify-center font-bold text-xs text-emerald-300">
                {user?.initials || "PA"}
              </div>
              <div className="flex-1 truncate">
                <div className="text-xs font-bold truncate">{user?.name || "Peter Alonge"}</div>
                <div className="text-[10px] text-emerald-400 font-semibold">VERIFIED CITIZEN</div>
              </div>
            </div>

            {/* Menu Sections */}
            <div className="flex-1 overflow-y-auto space-y-6 pr-1 py-2">
              {/* Emergency & Safety Tools */}
              <div className="space-y-2">
                <div className="text-[10px] font-bold uppercase tracking-wider text-emerald-400/80 px-2">
                  Safety Tools & Protocols
                </div>
                <nav className="space-y-1">
                  <Link
                    to="/account"
                    onClick={closeDrawer}
                    className="flex items-center space-x-3 px-3 py-2.5 rounded-xl hover:bg-emerald-500/10 text-xs font-semibold transition"
                  >
                    <span>📍</span>
                    <span>Transit Shield (Live Location)</span>
                  </Link>

                  <Link
                    to="/report"
                    onClick={closeDrawer}
                    className="flex items-center space-x-3 px-3 py-2.5 rounded-xl hover:bg-emerald-500/10 text-xs font-semibold transition"
                  >
                    <span>🛡️</span>
                    <span>1-Tap Whistleblower Mode</span>
                  </Link>
                </nav>
              </div>

              {/* Civic Resources */}
              <div className="space-y-2">
                <div className="text-[10px] font-bold uppercase tracking-wider text-emerald-400/80 px-2">
                  Civic Resources
                </div>
                <nav className="space-y-1">
                  <Link
                    to="/stats"
                    onClick={closeDrawer}
                    className="flex items-center space-x-3 px-3 py-2.5 rounded-xl hover:bg-emerald-500/10 text-xs font-semibold transition"
                  >
                    <span>📊</span>
                    <span>National Safety Heatmap</span>
                  </Link>

                  {/* Citizen Rights & Guidelines Trigger */}
                  <button
                    onClick={openRightsModal}
                    className="w-full flex items-center space-x-3 px-3 py-2.5 rounded-xl hover:bg-emerald-500/10 text-xs font-semibold text-left transition"
                  >
                    <span>📜</span>
                    <span>Citizen Rights & Guidelines</span>
                  </button>

                  <a
                    href="tel:112"
                    onClick={closeDrawer}
                    className="flex items-center space-x-3 px-3 py-2.5 rounded-xl hover:bg-emerald-500/10 text-xs font-semibold transition"
                  >
                    <span>🚨</span>
                    <span>Emergency Agency Contacts (112)</span>
                  </a>
                </nav>
              </div>
            </div>

            {/* Drawer Footer */}
            <div className="pt-4 border-t border-white/10 space-y-3">
              <div className="flex items-center justify-between text-[11px] opacity-60">
                <span>App Version</span>
                <span className="font-mono">v1.2.0 (2026)</span>
              </div>

              {user ? (
                <button
                  onClick={() => {
                    logout();
                    closeDrawer();
                  }}
                  className="w-full py-2.5 rounded-xl bg-red-500/20 hover:bg-red-500/30 text-red-400 border border-red-500/30 text-xs font-bold transition"
                >
                  Sign Out Account
                </button>
              ) : (
                <Link
                  to="/auth"
                  onClick={closeDrawer}
                  className="block w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-center text-xs font-bold transition shadow-md"
                >
                  Sign In
                </Link>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Citizen Rights & Guidelines Slide-up Modal */}
      {showRightsModal && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div
            className="fixed inset-0 bg-black/80 backdrop-blur-md transition-opacity"
            onClick={() => setShowRightsModal(false)}
          />

          <div
            className={`relative w-full max-w-xl max-h-[90vh] rounded-t-3xl sm:rounded-2xl p-6 overflow-y-auto z-10 shadow-2xl border ${
              isDark
                ? "bg-[#061e14] border-emerald-900/60 text-white"
                : "bg-white border-slate-200 text-slate-900"
            }`}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between pb-4 border-b border-white/10 sticky top-0 bg-inherit z-10">
              <div className="flex items-center space-x-2">
                <span className="text-xl">📜</span>
                <div>
                  <h2 className="text-base font-extrabold">Citizen Rights & Checkpoint Protocols</h2>
                  <p className="text-[10px] text-emerald-400 font-semibold">
                    1999 Constitution & Nigerian Police Act 2020
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowRightsModal(false)}
                className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-white/70 hover:text-white transition"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Modal Content Sections */}
            <div className="space-y-4 pt-4 text-xs">
              {/* Section 1: Phone Searches */}
              <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 space-y-2">
                <div className="flex items-center space-x-2 font-bold text-amber-400">
                  <span>📱</span>
                  <span>Digital Privacy & Phone Searches</span>
                </div>
                <p className="text-white/80 leading-relaxed">
                  Security officers cannot search your phone, WhatsApp messages, or banking apps without a valid court warrant or official authorization from a senior officer.
                </p>
              </div>

              {/* Section 2: Officer Identification */}
              <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 space-y-2">
                <div className="flex items-center space-x-2 font-bold text-emerald-400">
                  <span>🆔</span>
                  <span>Right to Request Identification</span>
                </div>
                <p className="text-white/80 leading-relaxed">
                  You have the legal right to respectfully ask for an officer’s name, service number, and command before answering non-emergency inquiries.
                </p>
              </div>

              {/* Section 3: Female Search Rules */}
              <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-2">
                <div className="flex items-center space-x-2 font-bold text-white">
                  <span>👩</span>
                  <span>Gender Search Regulations</span>
                </div>
                <p className="text-white/80 leading-relaxed">
                  Under the Police Act 2020, female citizens may only be physically searched by a female security officer.
                </p>
              </div>

              {/* Section 4: De-escalation Protocol */}
              <div className="p-4 rounded-xl bg-emerald-950/40 border border-emerald-800/40 space-y-2">
                <div className="font-bold text-emerald-300">🚨 De-escalation Steps at Checkpoints</div>
                <ul className="list-disc pl-4 space-y-1.5 text-white/70">
                  <li>Keep hands visible on the steering wheel or at waist height.</li>
                  <li>Turn on interior dome lights during night stops.</li>
                  <li>Comply calmly and state your rights respectfully without confrontation.</li>
                </ul>
              </div>
            </div>

            {/* Emergency Hotlines Call Button */}
            <div className="pt-6">
              <a
                href="tel:112"
                className="w-full py-3.5 rounded-xl bg-red-500 hover:bg-red-600 text-white font-extrabold text-xs uppercase tracking-wider flex items-center justify-center space-x-2 transition shadow-lg"
              >
                <span>📞</span>
                <span>CALL NATIONAL EMERGENCY DIRECTLY (112)</span>
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Main Page Content */}
      <main className="flex-1 pb-20">
        <Outlet />
      </main>

      {/* Bottom Navigation */}
      <nav
        className={`fixed bottom-0 inset-x-0 z-50 border-t transition-colors ${
          isDark
            ? "bg-[#061e14] border-emerald-900/40"
            : "bg-white border-slate-200"
        }`}
      >
        <div className="w-full max-w-4xl mx-auto flex justify-around items-center py-2.5 px-4">
          <Link
            to="/feed"
            className={`flex flex-col items-center space-y-1 text-xs transition ${
              location.pathname === "/feed"
                ? isDark
                  ? "text-yellow-400 font-semibold"
                  : "text-emerald-700 font-semibold"
                : isDark
                ? "text-white/70 hover:text-white"
                : "text-slate-500 hover:text-slate-900"
            }`}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
            <span>Feed</span>
          </Link>

          <Link
            to="/report"
            className={`flex flex-col items-center space-y-1 text-xs transition ${
              location.pathname === "/report"
                ? isDark
                  ? "text-yellow-400 font-semibold"
                  : "text-emerald-700 font-semibold"
                : isDark
                ? "text-white/70 hover:text-white"
                : "text-slate-500 hover:text-slate-900"
            }`}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v3m0 0v3m0-3h3m-3 0H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>Report</span>
          </Link>

          <Link
            to="/stats"
            className={`flex flex-col items-center space-y-1 text-xs transition ${
              location.pathname === "/stats"
                ? isDark
                  ? "text-yellow-400 font-semibold"
                  : "text-emerald-700 font-semibold"
                : isDark
                ? "text-white/70 hover:text-white"
                : "text-slate-500 hover:text-slate-900"
            }`}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
            <span>Stats</span>
          </Link>

          <Link
            to="/messages"
            className={`flex flex-col items-center space-y-1 text-xs transition ${
              location.pathname === "/messages"
                ? isDark
                  ? "text-yellow-400 font-semibold"
                  : "text-emerald-700 font-semibold"
                : isDark
                ? "text-white/70 hover:text-white"
                : "text-slate-500 hover:text-slate-900"
            }`}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
            </svg>
            <span>Inbox</span>
          </Link>

          <Link
            to="/account"
            className={`flex flex-col items-center space-y-1 text-xs transition ${
              location.pathname === "/account"
                ? isDark
                  ? "text-yellow-400 font-semibold"
                  : "text-emerald-700 font-semibold"
                : isDark
                ? "text-white/70 hover:text-white"
                : "text-slate-500 hover:text-slate-900"
            }`}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
            <span>Account</span>
          </Link>
        </div>
      </nav>
    </div>
  );
}