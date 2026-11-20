const ALLOWED = {
  "image/jpeg": { kind: "image", maxBytes: 4 * 1024 * 1024 },
  "image/png": { kind: "image", maxBytes: 4 * 1024 * 1024 },
  "video/mp4": { kind: "video", maxBytes: 12 * 1024 * 1024 },
};

const SUSPICIOUS_NAME = /(edit|edited|photoshop|lightroom|capcut|aftereffects|premiere|screenshot-edit)/i;

function readAscii(bytes, start, length) {
  return String.fromCharCode(...bytes.slice(start, start + length));
}

async function inspectJpeg(file) {
  const notes = [];
  const buf = await file.arrayBuffer();
  const bytes = new Uint8Array(buf);
  if (bytes[0] !== 0xff || bytes[1] !== 0xd8) {
    return { ok: false, notes: ["File header is not a valid JPEG."] };
  }
  notes.push("JPEG SOI marker present");

  let offset = 2;
  let software = "";
  let dateTime = "";
  while (offset + 4 < bytes.length) {
    if (bytes[offset] !== 0xff) break;
    const marker = bytes[offset + 1];
    const size = (bytes[offset + 2] << 8) + bytes[offset + 3];
    if (marker === 0xe1) {
      const payload = bytes.slice(offset + 4, offset + 2 + size);
      const header = readAscii(payload, 0, 4);
      if (header === "Exif") notes.push("EXIF metadata block found");
      const text = new TextDecoder("latin1").decode(payload);
      const sw = text.match(/Photoshop|GIMP|Pixlr|Snapseed|Lightroom/i);
      if (sw) software = sw[0];
      const dt = text.match(/\d{4}:\d{2}:\d{2} \d{2}:\d{2}:\d{2}/);
      if (dt) dateTime = dt[0].replace(/:/, "-").replace(/:/, "-").replace(" ", "T") + "Z";
    }
    if (marker === 0xda) break;
    offset += 2 + size;
  }

  if (software) {
    return {
      ok: false,
      notes: [...notes, `Editor signature detected (${software}). Edited media is blocked.`],
    };
  }
  return { ok: true, notes, capturedAt: dateTime || null };
}

async function inspectPng(file) {
  const buf = await file.arrayBuffer();
  const bytes = new Uint8Array(buf);
  const sig = [137, 80, 78, 71, 13, 10, 26, 10];
  const valid = sig.every((b, i) => bytes[i] === b);
  if (!valid) return { ok: false, notes: ["File header is not a valid PNG."] };
  const text = new TextDecoder("latin1").decode(bytes.slice(0, Math.min(bytes.length, 8192)));
  if (/Software.*(Photoshop|GIMP|Pixlr)/i.test(text)) {
    return { ok: false, notes: ["PNG metadata indicates an image editor."] };
  }
  return { ok: true, notes: ["PNG signature verified"] };
}

async function inspectMp4(file) {
  const buf = await file.slice(0, 64).arrayBuffer();
  const bytes = new Uint8Array(buf);
  const ascii = readAscii(bytes, 4, 8);
  if (!ascii.includes("ftyp")) {
    return { ok: false, notes: ["File is not a recognizable MP4 container."] };
  }
  return { ok: true, notes: ["MP4 ftyp box verified"] };
}

export async function validateMedia(file) {
  if (!file) return { ok: true, media: null, authenticity: { status: "skipped", notes: ["No media attached"] } };

  const rule = ALLOWED[file.type];
  if (!rule) {
    return {
      ok: false,
      error: "Only JPEG, PNG photos or MP4 videos are allowed.",
    };
  }
  if (file.size > rule.maxBytes) {
    return {
      ok: false,
      error: `File is too large for low-bandwidth use (max ${Math.round(rule.maxBytes / 1024 / 1024)}MB).`,
    };
  }
  if (SUSPICIOUS_NAME.test(file.name)) {
    return { ok: false, error: "Filename suggests edited content. Please upload original capture." };
  }

  let inspect = { ok: true, notes: [] };
  if (file.type === "image/jpeg") inspect = await inspectJpeg(file);
  if (file.type === "image/png") inspect = await inspectPng(file);
  if (file.type === "video/mp4") inspect = await inspectMp4(file);

  if (!inspect.ok) {
    return { ok: false, error: inspect.notes.join(" ") };
  }

  const capturedAt = inspect.capturedAt || new Date(file.lastModified).toISOString();
  const dataUrl = await fileToDataUrl(file);

  return {
    ok: true,
    media: {
      type: rule.kind,
      name: file.name,
      mime: file.type,
      size: file.size,
      dataUrl,
    },
    authenticity: {
      status: inspect.capturedAt ? "passed" : "warning",
      notes: [
        ...inspect.notes,
        `MIME ${file.type} accepted`,
        inspect.capturedAt ? "Capture timestamp extracted from metadata" : "Using file modified time as capture time",
      ],
    },
    capturedAt,
  };
}

function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export function getDeviceLocation() {
  return new Promise((resolve) => {
    if (!navigator.geolocation) {
      resolve({ coords: null, locationLabel: "Location unavailable" });
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        resolve({
          coords: { lat: Number(latitude.toFixed(5)), lng: Number(longitude.toFixed(5)) },
          locationLabel: `${latitude.toFixed(4)}, ${longitude.toFixed(4)}`,
        });
      },
      () => resolve({ coords: null, locationLabel: "Location permission denied" }),
      { enableHighAccuracy: false, timeout: 6000, maximumAge: 120000 }
    );
  });
}

export function formatWhen(iso) {
  if (!iso) return "Unknown time";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleString("en-NG", { dateStyle: "medium", timeStyle: "short" });
}
