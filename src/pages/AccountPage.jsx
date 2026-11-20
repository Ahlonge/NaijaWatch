import { useState } from "react";
import { useAuth } from "../context/AuthContext";

export default function AccountPage() {
  const { user } = useAuth();

  // Settings & Toggle States
  const [phone, setPhone] = useState("+234 803 123 4567");
  const [nextOfKin, setNextOfKin] = useState("+234 809 999 8888");
  const [stripExif, setStripExif] = useState(true);
  const [sosBroadcasts, setSosBroadcasts] = useState(true);
  const [checkInSent, setCheckInSent] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  // 1-Tap "I Am Safe" Arrival Share
  const handleQuickSafeCheckIn = async () => {
    const timestamp = new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });

    const safeMessage = `✅ SAFETY CHECK-IN: I have arrived safely at my destination at ${timestamp}. Tracked via NaijaWatch Transit Shield.`;

    if (navigator.share) {
      try {
        await navigator.share({
          title: "NaijaWatch - Safe Arrival Alert",
          text: safeMessage,
          url: window.location.origin,
        });
        setCheckInSent(true);
        setTimeout(() => setCheckInSent(false), 3000);
      } catch (err) {
        console.log("Share canceled", err);
      }
    } else {
      await navigator.clipboard.writeText(safeMessage);
      alert("Safe Arrival message copied to clipboard!");
      setCheckInSent(true);
      setTimeout(() => setCheckInSent(false), 3000);
    }
  };

  // Share Live Journey Telemetry
  const handleShareJourney = async () => {
    const shareData = {
      title: "NaijaWatch Transit Shield",
      text: "🚨 LIVE TRANSIT SHIELD: I am currently traveling. Track my live telemetry and route safety on NaijaWatch:",
      url: `${window.location.origin}/stats`,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (err) {
        console.log("Share canceled", err);
      }
    } else {
      await navigator.clipboard.writeText(`${shareData.text} ${shareData.url}`);
      alert("Journey tracking link copied to clipboard!");
    }
  };

  const handleSaveSettings = (e) => {
    e.preventDefault();
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  return (
    <div className="min-h-screen px-4 pt-6 pb-32 max-w-2xl mx-auto space-y-6 text-white font-sans">
      {/* 1. Verified Citizen Profile Card */}
      <div className="p-6 rounded-2xl bg-[#061e14] border border-emerald-900/50 shadow-2xl space-y-6">
        <div className="flex items-center space-x-5">
          <div className="w-16 h-16 rounded-full bg-emerald-950 border-2 border-emerald-400 flex items-center justify-center font-black text-xl text-emerald-400">
            {user?.initials || "PA"}
          </div>

          <div className="space-y-1">
            <div className="flex items-center space-x-2">
              <h1 className="text-xl font-black tracking-tight text-white">
                {user?.name || "Peter Alonge"}
              </h1>
              <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/40">
                VERIFIED CITIZEN
              </span>
            </div>
            <p className="text-xs text-emerald-400/80 font-medium">
              Lagos Command District • Member since 2026
            </p>
          </div>
        </div>

        <div className="border-t border-white/10 pt-4 grid grid-cols-3 gap-2 text-center">
          <div className="p-2">
            <div className="text-lg font-black text-white">12</div>
            <div className="text-[9px] font-bold uppercase tracking-wider text-white/50">
              REPORTS FILED
            </div>
          </div>
          <div className="p-2">
            <div className="text-lg font-black text-white">249</div>
            <div className="text-[9px] font-bold uppercase tracking-wider text-white/50">
              UPVOTES RECEIVED
            </div>
          </div>
          <div className="p-2">
            <div className="text-lg font-black text-white">98%</div>
            <div className="text-[9px] font-bold uppercase tracking-wider text-white/50">
              ACCURACY SCORE
            </div>
          </div>
        </div>
      </div>

      {/* 2. Transit Shield (Live Journey Tracking) */}
      <div className="p-6 rounded-2xl bg-[#061e14] border border-emerald-900/50 shadow-2xl space-y-4">
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <div className="flex items-center space-x-2">
            <span className="text-lg">📍</span>
            <h2 className="text-sm font-extrabold text-white">
              Transit Shield (Live Journey Tracking)
            </h2>
          </div>
          <span className="text-[10px] font-extrabold text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/30">
            ⚡ 2G / Low-Net Ready
          </span>
        </div>

        <p className="text-xs text-white/70 leading-relaxed">
          Broadcast real-time transit telemetry (coordinates, speed, battery level) to your loved ones. Optimized to transmit lightweight micro-payloads even on weak networks or EDGE connections.
        </p>

        {/* Action Buttons */}
        <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button
            onClick={handleShareJourney}
            className="w-full py-3 px-4 rounded-xl bg-emerald-950 hover:bg-emerald-900 text-emerald-300 border border-emerald-700/50 text-xs font-black uppercase tracking-wider transition flex items-center justify-center space-x-2"
          >
            <span>📲</span>
            <span>SHARE JOURNEY VIA WHATSAPP / SMS</span>
          </button>

          <button
            onClick={handleShareJourney}
            className="w-full py-3 px-4 rounded-xl bg-amber-400 hover:bg-amber-300 text-black text-xs font-black uppercase tracking-wider transition shadow-md flex items-center justify-center space-x-2"
          >
            <span>🚀</span>
            <span>START & SHARE JOURNEY</span>
          </button>
        </div>

        {/* Integrated 1-Tap "I Am Safe" Check-In Bar */}
        <div className="pt-1">
          <button
            onClick={handleQuickSafeCheckIn}
            className="w-full py-2.5 px-4 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/40 text-xs font-extrabold uppercase tracking-wider transition flex items-center justify-center space-x-2"
          >
            <span>✅</span>
            <span>
              {checkInSent ? "CHECK-IN ALERT BROADCASTED!" : "1-TAP 'I AM SAFE' ARRIVAL CHECK-IN"}
            </span>
          </button>
        </div>
      </div>

      {/* 3. Digital Identity & Security Protocols */}
      <div className="p-6 rounded-2xl bg-[#061e14] border border-emerald-900/50 shadow-2xl space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-extrabold text-white">
            Digital Identity & Security Protocols
          </h2>
          {isSaved && (
            <span className="text-[10px] font-bold text-emerald-400 bg-emerald-500/20 px-2.5 py-0.5 rounded border border-emerald-500/30">
              SAVED!
            </span>
          )}
        </div>

        <form onSubmit={handleSaveSettings} className="space-y-4">
          {/* Phone Number Field */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="text-[10px] font-extrabold uppercase tracking-wider text-white/70">
                REGISTERED PHONE NUMBER (MANDATORY FOR ACCESS)
              </label>
              <span className="text-[10px] font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/30">
                ✓ OTP VERIFIED
              </span>
            </div>

            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full p-3 rounded-xl bg-black/40 border border-emerald-900/60 text-xs font-mono text-white outline-none focus:border-emerald-400"
            />
            <p className="text-[11px] text-white/50 flex items-center space-x-1 pt-0.5">
              <span>🔒</span>
              <span>
                Standard reports attach this verified phone number for official agency follow-up when required.
              </span>
            </p>
          </div>

          {/* Whistleblower Identity Shield Box */}
          <div className="p-4 rounded-xl bg-emerald-950/40 border border-emerald-800/40 space-y-1">
            <div className="flex items-center space-x-2 text-xs font-bold text-emerald-400">
              <span>🛡️</span>
              <span>1-Tap Whistleblower Identity Shield:</span>
            </div>
            <p className="text-[11px] text-white/70 leading-relaxed pl-6">
              When submitting reports under <strong className="text-white">Whistleblower Mode</strong>, your phone number and identity are completely stripped. Only telemetry location hash data is sent to security agencies.
            </p>
          </div>

          {/* Toggle 1: Strip Media EXIF */}
          <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between">
            <div>
              <div className="text-xs font-bold text-white">Always Strip Media EXIF Data</div>
              <div className="text-[10px] text-white/50">
                Erase camera model and device signatures on photo/video uploads
              </div>
            </div>

            <button
              type="button"
              onClick={() => setStripExif(!stripExif)}
              className={`w-11 h-6 flex items-center rounded-full p-1 transition-colors ${
                stripExif ? "bg-emerald-500 justify-end" : "bg-white/20 justify-start"
              }`}
            >
              <div className="w-4 h-4 rounded-full bg-white shadow-md" />
            </button>
          </div>

          {/* Toggle 2: Emergency SOS Broadcasts */}
          <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between">
            <div>
              <div className="text-xs font-bold text-white">Emergency SOS Broadcasts</div>
              <div className="text-[10px] text-white/50">
                Receive urgent safety alerts for your registered LGA
              </div>
            </div>

            <button
              type="button"
              onClick={() => setSosBroadcasts(!sosBroadcasts)}
              className={`w-11 h-6 flex items-center rounded-full p-1 transition-colors ${
                sosBroadcasts ? "bg-emerald-500 justify-end" : "bg-white/20 justify-start"
              }`}
            >
              <div className="w-4 h-4 rounded-full bg-white shadow-md" />
            </button>
          </div>

          {/* Next of Kin Field */}
          <div className="space-y-1.5 pt-1">
            <label className="text-[10px] font-extrabold uppercase tracking-wider text-white/70">
              NEXT OF KIN / EMERGENCY SOS PHONE
            </label>
            <input
              type="tel"
              value={nextOfKin}
              onChange={(e) => setNextOfKin(e.target.value)}
              className="w-full p-3 rounded-xl bg-black/40 border border-emerald-900/60 text-xs font-mono text-white outline-none focus:border-emerald-400"
            />
          </div>

          {/* Submit Button */}
          <div className="pt-2">
            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-extrabold text-xs uppercase tracking-wider transition shadow-lg"
            >
              Save Security & Verification Settings
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}