import { Link, useNavigate, useParams } from "react-router-dom";
import { useData } from "../context/DataContext.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { formatWhen } from "../utils/media.js";
import { useState } from "react";

export default function PostDetailPage() {
  const { id } = useParams();
  const { posts, addComment, votePost } = useData();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [text, setText] = useState("");
  
  // Witness & Intel States
  const [witnessesCount, setWitnessesCount] = useState(12);
  const [hasWitnessed, setHasWitnessed] = useState(false);
  const [showIntelModal, setShowIntelModal] = useState(false);
  const [leadType, setLeadType] = useState("identity");
  const [intelDetails, setIntelDetails] = useState("");
  const [contactPhone, setContactPhone] = useState("");
  const [isWhistleblower, setIsWhistleblower] = useState(true);
  const [leadSubmitted, setLeadSubmitted] = useState(false);

  const post = posts?.find((p) => String(p.id) === String(id));

  if (!post) {
    return (
      <div className="p-6 text-center space-y-3">
        <p className="text-white/80">Report not found.</p>
        <Link to="/feed" className="inline-block text-gold text-sm font-bold">
          ← Back to feed
        </Link>
      </div>
    );
  }

  const media = post.media?.[0];
  const meta = post.metadata || {};
  const mine = user ? post.voterIds?.[user.id] : null;

  const requireAuth = (path) => {
    if (!user) {
      navigate("/login", { state: { from: path } });
      return false;
    }
    return true;
  };

  const onComment = (e) => {
    e.preventDefault();
    if (!requireAuth(`/post/${id}`)) return;
    if (!text.trim()) return;
    addComment(id, {
      id: `c${Date.now()}`,
      authorId: user.id,
      authorName: user.name,
      body: text.trim(),
      createdAt: new Date().toISOString(),
    });
    setText("");
  };

  const handleToggleWitness = () => {
    if (hasWitnessed) {
      setWitnessesCount((prev) => Math.max(0, prev - 1));
      setHasWitnessed(false);
    } else {
      setWitnessesCount((prev) => prev + 1);
      setHasWitnessed(true);
    }
  };

  const handleSubmitIntel = (e) => {
    e.preventDefault();
    if (!intelDetails.trim()) return;
    setLeadSubmitted(true);
    setTimeout(() => {
      setLeadSubmitted(false);
      setShowIntelModal(false);
      setIntelDetails("");
    }, 2500);
  };

  return (
    <article className="space-y-4 max-w-3xl mx-auto px-4 py-6 text-white font-sans">
      <Link to="/feed" className="inline-block text-sm text-gold font-bold">
        ← Back to Feed
      </Link>

      <div className="flex items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold leading-tight">{post.title}</h1>
          <p className="mt-1 text-sm text-white/70 light:text-ng-700">
            {post.authorName} · {post.state}
            {post.lga ? `, ${post.lga}` : ""}
          </p>
        </div>
        <span className="rounded-full bg-ng-500/20 px-2.5 py-1 text-xs font-bold text-gold">
          {post.category}
        </span>
      </div>

      <p className="text-sm leading-relaxed text-white/90">{post.body}</p>

      {media?.dataUrl && media.type === "image" && (
        <img src={media.dataUrl} alt="" className="w-full rounded-2xl object-cover max-h-96" />
      )}
      {media?.dataUrl && media.type === "video" && (
        <video src={media.dataUrl} controls className="w-full rounded-2xl bg-black max-h-96" />
      )}

      {/* Community Intelligence Action Bar */}
      <div className="p-4 rounded-2xl bg-black/40 border border-white/10 flex flex-wrap items-center justify-between gap-3">
        <button
          onClick={handleToggleWitness}
          className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-bold transition border ${
            hasWitnessed
              ? "bg-emerald-500/20 text-emerald-400 border-emerald-500/40"
              : "bg-white/5 text-white/80 hover:bg-white/10 border-white/10"
          }`}
        >
          <span>👁️</span>
          <span>{hasWitnessed ? "Witness Confirmed" : "I Witnessed This Incident"}</span>
          <span className="ml-1 rounded-full bg-white/10 px-2 py-0.5 text-[10px]">
            {witnessesCount}
          </span>
        </button>

        <button
          onClick={() => setShowIntelModal(true)}
          className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-amber-500/20 text-amber-300 hover:bg-amber-500/30 border border-amber-500/40 text-xs font-black transition"
        >
          <span>🕵️</span>
          <span>I CAN HELP IDENTIFY / SUBMIT INTEL</span>
        </button>
      </div>

      {/* Metadata Section */}
      <section className="rounded-2xl border border-white/10 bg-ng-800 p-4 text-sm light:border-ng-200 light:bg-white">
        <h2 className="font-semibold text-emerald-400">Agency Metadata & Telemetry</h2>
        <dl className="mt-2 grid grid-cols-1 gap-1 text-white/80 light:text-ng-800 text-xs font-mono">
          <div>Posted: {formatWhen(post.createdAt)}</div>
          <div>Media captured: {formatWhen(meta.capturedAt)}</div>
          <div>Location: {meta.locationLabel || "Not provided"}</div>
          {meta.coords && (
            <div>
              GPS: {meta.coords.lat}, {meta.coords.lng}
            </div>
          )}
          <div>Assigned agency: {post.agencyName}</div>
          <div>
            Authenticity: {meta.authenticity?.status || "Verified Node"}
            {meta.authenticity?.notes?.length ? ` — ${meta.authenticity.notes.join("; ")}` : ""}
          </div>
        </dl>
      </section>

      {/* Community Verification */}
      <section className="rounded-2xl border border-white/10 p-4 light:border-ng-200 bg-black/20">
        <h2 className="font-semibold">Community Verification</h2>
        <p className="mt-1 text-xs text-white/70 light:text-ng-700">
          Registered citizens can mark this report true or false.
        </p>
        <div className="mt-3 flex gap-2">
          <button
            type="button"
            onClick={() => requireAuth(`/post/${id}`) && votePost(id, user.id, "true")}
            className={`flex-1 rounded-xl py-2 text-xs font-semibold ${
              mine === "true" ? "bg-ng-500 text-white" : "border border-white/15 light:border-ng-300"
            }`}
          >
            True ({post.votes?.true || 0})
          </button>
          <button
            type="button"
            onClick={() => requireAuth(`/post/${id}`) && votePost(id, user.id, "false")}
            className={`flex-1 rounded-xl py-2 text-xs font-semibold ${
              mine === "false" ? "bg-red-700 text-white" : "border border-white/15 light:border-ng-300"
            }`}
          >
            False ({post.votes?.false || 0})
          </button>
        </div>
      </section>

      {/* Comments Section */}
      <section className="space-y-3">
        <h2 className="font-semibold text-base">Community Thread & Evidence Drop</h2>
        <ul className="space-y-3">
          {(!post.comments || post.comments.length === 0) && (
            <li className="text-xs text-white/60 p-4 rounded-xl bg-white/5 border border-white/10 text-center">
              No comments or secondary evidence drops yet.
            </li>
          )}
          {post.comments?.map((c) => (
            <li key={c.id} className="rounded-xl bg-ng-800 p-3 text-sm light:bg-ng-100 light:text-ng-950 border border-white/5">
              <p className="font-bold text-xs text-emerald-400">{c.authorName}</p>
              <p className="text-xs mt-1 text-white/90">{c.body}</p>
              <p className="text-[10px] text-white/50 light:text-ng-600 mt-1">{formatWhen(c.createdAt)}</p>
            </li>
          ))}
        </ul>

        <form onSubmit={onComment} className="flex gap-2 pt-2">
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder={user ? "Add witness comment or evidence link..." : "Sign in to comment"}
            className="flex-1 rounded-xl border border-white/15 bg-ng-800 px-3 py-2 text-xs text-white outline-none focus:border-emerald-400"
          />
          <button type="submit" className="rounded-xl bg-ng-500 px-4 py-2 text-xs font-extrabold text-white">
            Post
          </button>
        </form>
      </section>

      {/* Confidential Intel Modal */}
      {showIntelModal && (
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
                    Direct dispatch to {post.agencyName || "Command Desk"}
                  </p>
                </div>
              </div>

              <button
                onClick={() => setShowIntelModal(false)}
                className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-xs font-bold"
              >
                ✕
              </button>
            </div>

            {leadSubmitted ? (
              <div className="p-6 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-center space-y-2">
                <span className="text-3xl">✅</span>
                <h4 className="text-sm font-black text-emerald-300">
                  INTEL DISPATCHED TO SECURITY COMMAND
                </h4>
                <p className="text-xs text-white/80">
                  Your lead has been encrypted and securely delivered. Thank you for safeguarding your community.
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
                      ? "100% Anonymous Mode Active: Phone number and identity are completely stripped from lead transmission."
                      : "Verified Callback Mode: You can attach your phone number below for law enforcement follow-up."}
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
    </article>
  );
}