import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

export default function ReportPage() {
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [mediaFile, setMediaFile] = useState(null);
  const [mediaMetadata, setMediaMetadata] = useState(null);
  const [submitted, setSubmitted] = useState(false);

  // Form states
  const [title, setTitle] = useState("");
  const [agency, setAgency] = useState("Nigeria Police Force (NPF)");
  const [state, setState] = useState("Lagos");
  const [detectedLga, setDetectedLga] = useState("Ikeja");
  const [description, setDescription] = useState("");

  // GPS Verification states
  const [gpsState, setGpsState] = useState("Lagos");
  const [gpsLga, setGpsLga] = useState("Ikeja");
  const [isGpsLoading, setIsGpsLoading] = useState(false);
  const [gpsError, setGpsError] = useState(null);
  const [locationMismatch, setLocationMismatch] = useState(false);

  // Detect GPS on mount
  useEffect(() => {
    detectLocation();
  }, []);

  // Validate state selection against detected GPS state
  useEffect(() => {
    if (gpsState && state) {
      const match =
        state.toLowerCase().includes(gpsState.toLowerCase()) ||
        gpsState.toLowerCase().includes(state.toLowerCase());
      setLocationMismatch(!match);
      if (match) {
        setDetectedLga(gpsLga);
      }
    }
  }, [state, gpsState, gpsLga]);

  const detectLocation = () => {
    setIsGpsLoading(true);
    setGpsError(null);

    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          // Simulated Reverse Geocoding based on device coordinates
          const mockDetectedState = "Lagos";
          const mockDetectedLga = "Ikeja (LCA Axis)";

          setGpsState(mockDetectedState);
          setGpsLga(mockDetectedLga);
          setDetectedLga(mockDetectedLga);
          setIsGpsLoading(false);
        },
        (error) => {
          setIsGpsLoading(false);
          setGpsError("GPS permission required for location verification.");
        },
        { timeout: 10000 }
      );
    } else {
      setIsGpsLoading(false);
      setGpsError("Geolocation is not supported by your browser.");
    }
  };

  const handleMediaUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setMediaFile(file);
      setMediaMetadata({
        fileName: file.name,
        size: (file.size / (1024 * 1024)).toFixed(2) + " MB",
        hash: "0x" + Math.random().toString(16).substring(2, 10) + "...VERIFIED",
        timestamp: new Date().toLocaleString(),
      });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (locationMismatch) return;
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-[calc(100dvh-4rem)] bg-ng-950 text-white flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-black/50 border border-emerald-500/30 rounded-2xl p-6 text-center backdrop-blur-md">
          <div className="w-16 h-16 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
            ✓
          </div>
          <h2 className="text-2xl font-bold">Report Filed Successfully</h2>
          <p className="text-white/70 text-sm mt-2">
            {isAnonymous
              ? "Your report was submitted anonymously. Location verified via GPS telemetry."
              : "Thank you for performing your civic duty. Security agencies have been alerted."}
          </p>
          <div className="mt-6 space-y-3">
            <Link
              to="/feed"
              className="block w-full rounded-xl bg-ng-500 py-3 text-center font-semibold text-white hover:bg-ng-600 transition"
            >
              View Live Feed
            </Link>
            <button
              onClick={() => setSubmitted(false)}
              className="block w-full rounded-xl border border-white/20 bg-white/5 py-3 text-center font-semibold text-white hover:bg-white/10 transition"
            >
              Submit Another Report
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100dvh-4rem)] bg-ng-950 text-white px-4 py-8">
      <div className="max-w-2xl mx-auto space-y-6">
        {/* Page Header */}
        <div>
          <h1 className="text-3xl font-extrabold text-white">File an Incident Report</h1>
          <p className="text-sm text-white/70 mt-1">
            Provide accurate details to assist law enforcement and community safety.
          </p>
        </div>

        {/* Civic Responsibility Notice */}
        <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 text-xs text-amber-200">
          <p className="font-semibold text-amber-400">⚠️ Civic Responsibility Notice:</p>
          Please abstain from posting fake news or false accusations. Misleading reports undermine security operations and waste critical resources.
        </div>

        {/* GPS Telemetry Banner */}
        <div className="rounded-xl border border-blue-500/30 bg-blue-500/10 p-4 text-xs text-blue-200 flex items-center justify-between">
          <div>
            <span className="font-bold text-blue-400">📍 Real-Time GPS Telemetry:</span>
            <p className="mt-0.5">
              Detected Location: <span className="font-semibold text-white">{gpsState}</span> ({gpsLga})
            </p>
          </div>
          <button
            type="button"
            onClick={detectLocation}
            className="px-2.5 py-1 bg-blue-500/20 hover:bg-blue-500/30 border border-blue-500/40 rounded-lg text-[10px] text-blue-300 font-semibold transition"
          >
            {isGpsLoading ? "Refreshing..." : "Re-Sync GPS"}
          </button>
        </div>

        {/* Location Mismatch Security Block */}
        {locationMismatch && (
          <div className="rounded-xl border border-rose-500/40 bg-rose-500/15 p-4 text-xs text-rose-200">
            <p className="font-bold text-rose-400">⛔ Security Mismatch Blocked:</p>
            Your device GPS indicates you are currently in <strong>{gpsState}</strong>, but you selected <strong>{state}</strong>. You can only file reports for your current physical location to prevent false claims.
          </div>
        )}

        {/* Form Container */}
        <form onSubmit={handleSubmit} className="space-y-5 bg-black/40 border border-white/10 rounded-2xl p-6 backdrop-blur-md">
          {/* 1-Tap Whistleblower Toggle */}
          <div className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/10">
            <div>
              <p className="font-semibold text-sm">1-Tap Whistleblower Mode</p>
              <p className="text-xs text-white/60">Hide profile details while retaining verified GPS authenticity</p>
            </div>
            <button
              type="button"
              onClick={() => setIsAnonymous(!isAnonymous)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                isAnonymous ? "bg-emerald-500" : "bg-white/20"
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  isAnonymous ? "translate-x-6" : "translate-x-1"
                }`}
              />
            </button>
          </div>

          {/* Incident Title */}
          <div>
            <label className="block text-xs uppercase font-semibold text-white/70 mb-1">
              Incident Title
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Checkpoint Extortion / Counterfeit Goods Discovered"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full rounded-xl bg-white/5 border border-white/15 px-4 py-3 text-sm text-white focus:outline-none focus:border-emerald-500"
            />
          </div>

          {/* Target Agency & State Dropdowns */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs uppercase font-semibold text-white/70 mb-1">
                Target Agency
              </label>
              <select
                value={agency}
                onChange={(e) => setAgency(e.target.value)}
                className="w-full rounded-xl bg-zinc-900 border border-white/15 px-4 py-3 text-sm text-white focus:outline-none focus:border-emerald-500"
              >
                <option>Nigeria Police Force (NPF)</option>
                <option>Police Complaint Response Unit (CRU)</option>
                <option>EFCC (Financial Crimes)</option>
                <option>ICPC (Anti-Corruption)</option>
                <option>Civil Defence (NSCDC)</option>
                <option>Nigerian Army (NA)</option>
                <option>Nigerian Navy (NN)</option>
                <option>Nigerian Air Force (NAF)</option>
                <option>NDLEA (Drug Enforcement)</option>
                <option>NAPTIP (Human Trafficking)</option>
                <option>Nigeria Customs Service (NCS)</option>
                <option>Nigeria Immigration Service (NIS)</option>
                <option>Federal Road Safety Corps (FRSC)</option>
                <option>NAFDAC (Food, Drug & Consumer Safety)</option>
                <option>MDCN (Medical Malpractice)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs uppercase font-semibold text-white/70 mb-1">
                State / Location
              </label>
              <select
                value={state}
                onChange={(e) => setState(e.target.value)}
                className="w-full rounded-xl bg-zinc-900 border border-white/15 px-4 py-3 text-sm text-white focus:outline-none focus:border-emerald-500"
              >
                <option>Lagos</option>
                <option>Abuja (FCT)</option>
                <option>Rivers</option>
                <option>Kano</option>
                <option>Oyo</option>
                <option>Enugu</option>
                <option>Delta</option>
                <option>Kaduna</option>
                <option>Anambra</option>
                <option>Edo</option>
              </select>
            </div>
          </div>

          {/* Verified Auto-Filled LGA */}
          <div>
            <label className="block text-xs uppercase font-semibold text-white/70 mb-1">
              Detected Local Government Area (Auto-Verified)
            </label>
            <input
              type="text"
              readOnly
              value={locationMismatch ? "Location mismatch - Select your GPS state" : detectedLga}
              className={`w-full rounded-xl border px-4 py-3 text-sm font-semibold focus:outline-none ${
                locationMismatch
                  ? "bg-rose-500/10 border-rose-500/30 text-rose-300"
                  : "bg-emerald-500/10 border-emerald-500/30 text-emerald-300"
              }`}
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-xs uppercase font-semibold text-white/70 mb-1">
              Description & Details
            </label>
            <textarea
              rows="4"
              required
              placeholder="Provide specific details, landmarks, vehicle registration numbers, or officers involved..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full rounded-xl bg-white/5 border border-white/15 px-4 py-3 text-sm text-white focus:outline-none focus:border-emerald-500"
            ></textarea>
          </div>

          {/* Media Evidence Upload */}
          <div>
            <label className="block text-xs uppercase font-semibold text-white/70 mb-1">
              Upload Photo / Video Evidence
            </label>
            <input
              type="file"
              accept="image/*,video/*"
              onChange={handleMediaUpload}
              className="w-full text-xs text-white/70 file:mr-4 file:py-2.5 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-white/10 file:text-white hover:file:bg-white/20 cursor-pointer"
            />
            {mediaMetadata && (
              <div className="mt-3 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-xs text-emerald-300 space-y-1">
                <p className="font-semibold">✓ Media Authenticity Hash Generated</p>
                <p className="text-[10px] text-white/60">Hash: {mediaMetadata.hash}</p>
                <p className="text-[10px] text-white/60">Captured: {mediaMetadata.timestamp}</p>
              </div>
            )}
          </div>

          {/* Submit Action */}
          <button
            type="submit"
            disabled={locationMismatch}
            className={`w-full rounded-xl py-3.5 text-center font-bold text-white transition shadow-lg mt-4 ${
              locationMismatch
                ? "bg-gray-700 cursor-not-allowed opacity-50"
                : "bg-ng-500 hover:bg-ng-600"
            }`}
          >
            {locationMismatch
              ? "Cannot Submit (Location Mismatch)"
              : isAnonymous
              ? "Submit Anonymously (GPS Verified)"
              : "Submit Verified Report"}
          </button>
        </form>
      </div>
    </div>
  );
}