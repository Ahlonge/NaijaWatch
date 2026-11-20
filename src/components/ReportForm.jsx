import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AGENCIES, CATEGORIES, NIGERIAN_STATES } from "../data/constants.js";
import { useAuth } from "../context/AuthContext.jsx";
import { useData } from "../context/DataContext.jsx";
import { getDeviceLocation, validateMedia } from "../utils/media.js";
import { storage } from "../utils/storage.js";

export default function ReportForm() {
  const { user } = useAuth();
  const { addPost } = useData();
  const navigate = useNavigate();
  const draft = useMemo(() => storage.getDraft() || {}, []);

  const [form, setForm] = useState({
    title: draft.title || "",
    body: draft.body || "",
    state: draft.state || "Lagos",
    lga: draft.lga || "",
    category: draft.category || "Crime",
    agencyId: draft.agencyId || "police",
  });
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    storage.setDraft(form);
  }, [form]);

  const onChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onFile = (e) => {
    const next = e.target.files?.[0] || null;
    setFile(next);
    setPreview(next ? URL.createObjectURL(next) : null);
    setStatus("");
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!user) {
      navigate("/login", { state: { from: "/report" } });
      return;
    }
    if (!form.title.trim() || !form.body.trim()) {
      setStatus("Add a title and description.");
      return;
    }
    setBusy(true);
    setStatus("Checking media authenticity…");
    const mediaResult = await validateMedia(file);
    if (!mediaResult.ok) {
      setBusy(false);
      setStatus(mediaResult.error);
      return;
    }
    const geo = await getDeviceLocation();
    const agency = AGENCIES.find((a) => a.id === form.agencyId);
    const post = {
      id: `p${Date.now()}`,
      authorId: user.id,
      authorName: user.name,
      state: form.state,
      lga: form.lga.trim(),
      category: form.category,
      agencyId: agency.id,
      agencyName: agency.name,
      title: form.title.trim(),
      body: form.body.trim(),
      createdAt: new Date().toISOString(),
      metadata: {
        capturedAt: mediaResult.capturedAt || new Date().toISOString(),
        locationLabel: geo.locationLabel,
        coords: geo.coords,
        authenticity: mediaResult.authenticity,
      },
      media: mediaResult.media ? [mediaResult.media] : [],
      comments: [],
      votes: { true: 0, false: 0 },
      voterIds: {},
    };
    addPost(post);
    storage.setDraft(null);
    setBusy(false);
    navigate(`/post/${post.id}`);
  };

  return (
    <form onSubmit={submit} className="space-y-4">
      <Field label="Title">
        <input
          name="title"
          value={form.title}
          onChange={onChange}
          maxLength={120}
          className={inputClass}
          placeholder="What happened?"
        />
      </Field>
      <Field label="Description">
        <textarea
          name="body"
          value={form.body}
          onChange={onChange}
          rows={4}
          className={inputClass}
          placeholder="Facts only. Avoid rumours."
        />
      </Field>
      <div className="grid grid-cols-2 gap-3">
        <Field label="State">
          <select name="state" value={form.state} onChange={onChange} className={inputClass}>
            {NIGERIAN_STATES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </Field>
        <Field label="LGA / area">
          <input name="lga" value={form.lga} onChange={onChange} className={inputClass} placeholder="e.g. Ikeja" />
        </Field>
      </div>
      <Field label="Category">
        <select name="category" value={form.category} onChange={onChange} className={inputClass}>
          {CATEGORIES.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
      </Field>
      <Field label="Report to">
        <select name="agencyId" value={form.agencyId} onChange={onChange} className={inputClass}>
          {AGENCIES.map((a) => (
            <option key={a.id} value={a.id}>
              {a.name}
            </option>
          ))}
        </select>
      </Field>
      <Field label="Photo (JPEG/PNG) or video (MP4)">
        <input
          type="file"
          accept="image/jpeg,image/png,video/mp4"
          onChange={onFile}
          className="block w-full text-sm file:mr-3 file:rounded-lg file:border-0 file:bg-ng-500 file:px-3 file:py-2 file:text-white"
        />
      </Field>
      {preview && file?.type.startsWith("image/") && (
        <img src={preview} alt="Preview" className="max-h-48 w-full rounded-xl object-cover" />
      )}
      {preview && file?.type.startsWith("video/") && (
        <video src={preview} controls className="max-h-48 w-full rounded-xl bg-black" />
      )}
      {status && <p className="text-sm text-gold">{status}</p>}
      <button
        type="submit"
        disabled={busy}
        className="w-full rounded-xl bg-ng-500 py-3 font-semibold text-white disabled:opacity-60"
      >
        {busy ? "Submitting…" : "Submit report"}
      </button>
      <p className="rounded-xl border border-gold/40 bg-gold/10 px-3 py-3 text-sm text-gold">
        Please abstain from posting fake news to help Nigeria and its security agencies.
      </p>
    </form>
  );
}

function Field({ label, children }) {
  return (
    <label className="block text-sm">
      <span className="mb-1 block font-medium text-white/80 light:text-ng-800">{label}</span>
      {children}
    </label>
  );
}

const inputClass =
  "w-full rounded-xl border border-white/15 bg-ng-900 px-3 py-2 text-white outline-none focus:border-ng-400 light:border-ng-200 light:bg-white light:text-ng-950";
