import { useState } from "react";

const NIGERIAN_STATES = [
  "Abia", "Adamawa", "Akwa Ibom", "Anambra", "Bauchi", "Bayelsa", "Benue", "Borno",
  "Cross River", "Delta", "Ebonyi", "Edo", "Ekiti", "Enugu", "FCT - Abuja", "Gombe",
  "Imo", "Jigawa", "Kaduna", "Kano", "Katsina", "Kebbi", "Kogi", "Kwara",
  "Lagos", "Nasarawa", "Niger", "Ogun", "Ondo", "Osun", "Oyo", "Plateau",
  "Rivers", "Sokoto", "Taraba", "Yobe", "Zamfara"
];

const INITIAL_REPORTS = [
  {
    id: 1,
    title: "Illegal Extortion Checkpoint along Expressway",
    agency: "Police Complaint Response Unit (CRU)",
    state: "Lagos",
    lga: "Ikeja",
    timestamp: "20 mins ago",
    status: "Under Investigation",
    description: "Unsanctioned officers stopping vehicles demanding illegal fees near the toll gate.",
    isAnonymous: true,
    author: "Anonymous Whistleblower",
    upvotes: 42,
    downvotes: 3,
    witnesses: 19,
    mediaHash: "0x8f3a9b2...VERIFIED",
  },
  {
    id: 2,
    title: "Counterfeiting Workshop Discovered",
    agency: "NAFDAC (Food, Drug & Consumer Safety)",
    state: "Kano",
    lga: "Kano Municipal",
    timestamp: "2 hours ago",
    status: "Action Taken",
    description: "Raid initiated following community tips regarding fake pharmaceutical packaging.",
    isAnonymous: false,
    author: "Community Watch Admin",
    upvotes: 118,
    downvotes: 1,
    witnesses: 45,
    mediaHash: "0x1d4e7f8...VERIFIED",
  },
  {
    id: 3,
    title: "Oil Bunkering & Pipeline Vandalism",
    agency: "Nigerian Navy (NN)",
    state: "Rivers",
    lga: "Port Harcourt",
    timestamp: "5 hours ago",
    status: "Resolved",
    description: "Illegal refitting barge intercepted. Suspects handed over for investigation.",
    isAnonymous: true,
    author: "Anonymous Whistleblower",
    upvotes: 89,
    downvotes: 2,
    witnesses: 31,
    mediaHash: "0x9c2b5a1...VERIFIED",
  },
];

export default function FeedPage() {
  const [reports, setReports] = useState(INITIAL_REPORTS);
  const [selectedState, setSelectedState] = useState("All");

  // Intel Modal States
  const [activeIntelPost, setActiveIntelPost] = useState(null);
  const [leadType, setLeadType] = useState("identity");
  const [intelDetails, setIntelDetails] = useState("");
  const [isWhistleblower, setIsWhistleblower] = useState(true);
  const [contactPhone, setContactPhone] = useState("");
  const [leadSubmitted, setLeadSubmitted] = useState(false);

  const handleVote = (id, type) => {
    setReports((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          return {
            ...item,
            upvotes: type === "up" ? item.upvotes + 1 : item.upvotes,
            downvotes: type === "down" ? item.downvotes + 1 : item.downvotes,
          };
        }
        return item;
      })
    );
  };

  const handleWitness = (id) => {
    setReports((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          return {
            ...item,
            witnesses: item.witnesses + 1,
          };
        }
        return item;
      })
    );
  };

  const handleSubmitIntel = (e) => {
    e.preventDefault();
    if (!intelDetails.trim()) return;
    setLeadSubmitted(true);
    setTimeout(() => {
      setLeadSubmitted(false);
      setActiveIntelPost(null);
      setIntelDetails("");
    }, 2500);
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case "Pending":
        return "bg-amber-500/20 text-amber-400 border-amber-500/30";
      case "Under Investigation":
        return "bg-blue-500/20 text-blue-400 border-blue-500/30";
      case "Action Taken":
        return "bg-purple-500/20 text-purple-400 border-purple-500/30";
      case "Resolved":
        return "bg-emerald-500/20 text-emerald-400 border-emerald-500/30";
      default:
        return "bg-gray-500/20 text-gray-400 border-gray-500/30";
    }
  };

  const filteredReports =
    selectedState === "All"
      ? reports
      : reports.filter(
          (r) =>
            r.state.toLowerCase() === selectedState.toLowerCase() ||
            (selectedState === "FCT - Abuja" && r.state === "Abuja")
        );

  return (
    <div className="min-h-[calc(100dvh-4rem)] bg-ng-950 text-white px-4 py-8 font-sans">
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-extrabold text-white">Live Incident Feed</h1>
            <p className="text-sm text-white/70">
              Real-time crowdsourced security, witness drops & accountability telemetry.
            </p>
          </div>

          <select
            value={selectedState}
            onChange={(e) => setSelectedState(e.target.value)}
            className="rounded-xl bg-zinc-900 border border-white/15 px-4 py-2 text-xs text-white focus:outline-none focus:border-emerald-500 max-w-xs"
          >
            <option value="All">All States</option>
            {NIGERIAN_STATES.map((state) => (
              <option key={state} value={state}>
                {state} {state === "FCT - Abuja" ? "" : "State"}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-4">
          {filteredReports.length > 0 ? (
            filteredReports.map((report) => (
              <div
                key={report.id}
                className="rounded-2xl border border-white/10 bg-black/40 p-5 backdrop-blur-md space-y-3 shadow-xl"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
                    {report.agency}
                  </span>

                  <span
                    className={`text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border ${getStatusBadge(
                      report.status
                    )}`}
                  >
                    ● {report.status}
                  </span>
                </div>

                <div>
                  <h2 className="text-lg font-bold text-white">{report.title}</h2>
                  <div className="flex items-center space-x-2 text-xs text-white/50 mt-1">
                    <span>
                      {report.state} ({report.lga})
                    </span>
                    <span>•</span>
                    <span>{report.timestamp}</span>
                    <span>•</span>
                    <span className={report.isAnonymous ? "text-amber-400 font-bold" : "text-white/70"}>
                      {report.author}
                    </span>
                  </div>
                </div>

                <p className="text-sm text-white/80 leading-relaxed">{report.description}</p>

                {report.mediaHash && (
                  <div className="inline-flex items-center space-x-1.5 text-[10px] text-emerald-400 bg-emerald-500/5 px-2.5 py-1 rounded-md border border-emerald-500/20 font-mono">
                    <span>🔒 Media Hash Verified:</span>
                    <span>{report.mediaHash}</span>
                  </div>
                )}

                {/* Verification Bar */}
                <div className="pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => handleVote(report.id, "up")}
                      className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-emerald-400 transition"
                    >
                      <span>✓ Confirm True</span>
                      <span className="font-bold text-white">({report.upvotes})</span>
                    </button>

                    <button
                      onClick={() => handleVote(report.id, "down")}
                      className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-rose-400 transition"
                    >
                      <span>✕ Flag Unverified</span>
                      <span className="font-bold text-white">({report.downvotes})</span>
                    </button>
                  </div>

                  {/* Community Witness Counter */}
                  <button
                    onClick={() => handleWitness(report.id)}
                    className="flex items-center space-x-1 px-3 py-1.5 rounded-lg bg-emerald-500/10 text-emerald-300 border border-emerald-500/30 text-xs font-bold transition hover:bg-emerald-500/20"
                  >
                    <span>👁️ I Saw This Too</span>
                    <span className="ml-1 bg-emerald-500/20 px-1.5 py-0.2 rounded-full text-[10px]">
                      {report.witnesses}
                    </span>
                  </button>
                </div>

                {/* Confidential Lead Trigger */}
                <div className="pt-2 border-t border-white/5 flex justify-end">
                  <button
                    onClick={() => setActiveIntelPost(report)}
                    className="px-3.5 py-1.5 rounded-xl bg-amber-500/20 text-amber-300 hover:bg-amber-500/30 border border-amber-500/40 text-xs font-black transition flex items-center space-x-1.5"
                  >
                    <span>🕵️</span>
                    <span>I CAN HELP IDENTIFY / SUBMIT INTEL</span>
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="rounded-2xl border border-white/10 bg-black/40 p-8 text-center text-white/60">
              No reported incidents for <strong>{selectedState}</strong> at this time.
            </div>
          )}
        </div>
      </div>

      {/* Confidential Intel Modal */}
      {activeIntelPost && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-2xl bg-[#061e14] border border-emerald-900/60 p-6 space-y-4 text-white shadow-2xl relative">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div className="flex items-center space-x-2">
                <span className="text-xl">🛡️</span>
                <div>
                  <h3 className="text-sm font-extrabold text-white">
                    Submit Confidential Lead / Tipoff
                  </h3>
                  <p className="text-[11px] text-emerald-400/80">
                    Direct dispatch to {activeIntelPost.agency}
                  </p>
                </div>
              </div>

              <button
                onClick={() => setActiveIntelPost(null)}
                className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-xs font-bold"
              >
                ✕
              </button>
            </div>

            {leadSubmitted ? (
              <div className="p-6 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-center space-y-2">
                <span className="text-3xl">✅</span>
                <h4 className="text-sm font-black text-emerald-300">
                  INTEL DISPATCHED TO {activeIntelPost.agency.toUpperCase()}
                </h4>
                <p className="text-xs text-white/80">
                  Your lead has been encrypted and securely delivered to local command. Thank you for safeguarding your community.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmitIntel} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-extrabold uppercase tracking-wider text-white/70">
                    Select Lead Category
                  </label>
                  <select
                    value={leadType}
                    onChange={(e) => setLeadType(e.target.value)}
                    className="w-full p-2.5 rounded-xl bg-black/40 border border-emerald-900/60 text-xs text-white outline-none focus:border-emerald-400"
                  >
                    <option value="identity">👤 Suspect Identity / Known Alias</option>
                    <option value="vehicle">🚗 Vehicle Tag / Escape Route</option>
                    <option value="location">📍 Last Known Location / Hideout</option>
                    <option value="assistance">🤝 Direct Eyewitness Statement Offer</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-extrabold uppercase tracking-wider text-white/70">
                    Confidential Intelligence Details
                  </label>
                  <textarea
                    required
                    rows={3}
                    value={intelDetails}
                    onChange={(e) => setIntelDetails(e.target.value)}
                    placeholder="Provide specific details (e.g. 'Person was wearing a red hoodie driving a dark green bus towards Ikeja...')"
                    className="w-full p-3 rounded-xl bg-black/40 border border-emerald-900/60 text-xs text-white outline-none focus:border-emerald-400"
                  />
                </div>

                <div className="p-3 rounded-xl bg-emerald-950/40 border border-emerald-800/40 space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2 text-xs font-bold text-emerald-300">
                      <span>🔒</span>
                      <span>1-Tap Whistleblower Anonymity</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => setIsWhistleblower(!isWhistleblower)}
                      className={`w-10 h-5 flex items-center rounded-full p-0.5 transition-colors ${
                        isWhistleblower ? "bg-emerald-500 justify-end" : "bg-white/20 justify-start"
                      }`}
                    >
                      <div className="w-4 h-4 rounded-full bg-white shadow-md" />
                    </button>
                  </div>

                  <p className="text-[10px] text-white/60">
                    {isWhistleblower
                      ? "100% Anonymous Mode Active: Your phone number and identity are completely stripped from lead transmission."
                      : "Verified Callback Mode: You can attach your phone number below so law enforcement can follow up directly."}
                  </p>

                  {!isWhistleblower && (
                    <input
                      type="tel"
                      placeholder="Enter phone number for agency follow-up"
                      value={contactPhone}
                      onChange={(e) => setContactPhone(e.target.value)}
                      className="w-full p-2.5 rounded-lg bg-black/60 border border-emerald-800 text-xs font-mono text-white outline-none"
                    />
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-black font-extrabold text-xs uppercase tracking-wider transition shadow-lg flex items-center justify-center space-x-2"
                >
                  <span>🚀</span>
                  <span>TRANSMIT CONFIDENTIAL LEAD TO COMMAND</span>
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}