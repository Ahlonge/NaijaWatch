import { useAuth } from "../context/AuthContext";
import { Navigate, Link } from "react-router-dom";

export default function AccountPage() {
  const { user, logout } = useAuth();

  // Redirect to sign in page if logged out
  if (!user) {
    return <Navigate to="/auth" replace />;
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-6">
      {/* Account Profile Card */}
      <div className="bg-[#082216] border border-emerald-900/40 rounded-2xl p-6 shadow-xl">
        <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-6">
          <div className="w-20 h-20 rounded-full bg-emerald-950 border-2 border-emerald-500 flex items-center justify-center font-black text-2xl text-emerald-400">
            {user.initials || "PA"}
          </div>
          <div className="text-center sm:text-left space-y-1">
            <div className="flex items-center justify-center sm:justify-start space-x-2">
              <h2 className="text-xl font-bold text-white">{user.name || "Peter Alonge"}</h2>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                VERIFIED CITIZEN
              </span>
            </div>
            <p className="text-xs text-white/60">
              {user.district || "Lagos Command District"} • Member since 2026
            </p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t border-emerald-900/40 text-center">
          <div>
            <div className="text-lg font-black text-white">12</div>
            <div className="text-[10px] text-white/50 uppercase tracking-wider font-semibold">Reports Filed</div>
          </div>
          <div>
            <div className="text-lg font-black text-white">249</div>
            <div className="text-[10px] text-white/50 uppercase tracking-wider font-semibold">Upvotes Received</div>
          </div>
          <div>
            <div className="text-lg font-black text-white">98%</div>
            <div className="text-[10px] text-white/50 uppercase tracking-wider font-semibold">Accuracy Score</div>
          </div>
        </div>
      </div>

      {/* Security Protocols */}
      <div className="bg-[#082216] border border-emerald-900/40 rounded-2xl p-6 space-y-6 shadow-xl">
        <h3 className="text-base font-bold text-white tracking-wide">
          Digital Identity & Security Protocols
        </h3>

        {/* Phone Section */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-xs font-semibold text-white/80">
              REGISTERED PHONE NUMBER (MANDATORY FOR ACCESS)
            </label>
            <span className="text-[10px] font-bold text-emerald-400 bg-emerald-500/20 px-2 py-0.5 rounded border border-emerald-500/30">
              ✓ OTP VERIFIED
            </span>
          </div>
          <input
            type="text"
            readOnly
            value={user.phone || "+234 803 123 4567"}
            className="w-full px-4 py-2.5 rounded-xl bg-[#04160d] border border-emerald-900/50 text-white/80 text-sm focus:outline-none"
          />
          <p className="text-[11px] text-white/50">
            🔒 Standard reports attach this verified phone number for official agency follow-up when required.
          </p>
        </div>

        {/* Whistleblower Shield Banner */}
        <div className="p-4 rounded-xl bg-emerald-950/40 border border-emerald-800/40 text-xs text-white/80 space-y-1">
          <div className="font-bold text-emerald-400 flex items-center space-x-1.5">
            <span>🛡️ 1-Tap Whistleblower Identity Shield</span>
          </div>
          <p className="text-white/60 leading-relaxed">
            When submitting reports under <strong className="text-white">Whistleblower Mode</strong>, your phone number and identity are completely stripped. Only telemetry location hash data is sent to security agencies.
          </p>
        </div>
      </div>
    </div>
  );
}