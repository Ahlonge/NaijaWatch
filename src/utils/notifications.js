export async function requestNotifyPermission() {
  if (!("Notification" in window)) return "unsupported";
  if (Notification.permission === "granted") return "granted";
  if (Notification.permission === "denied") return "denied";
  return Notification.requestPermission();
}

export function simulatePush({ title, body }) {
  const event = new CustomEvent("nw-notify", { detail: { title, body, at: Date.now() } });
  window.dispatchEvent(event);

  if ("Notification" in window && Notification.permission === "granted") {
    try {
      new Notification(title, { body, icon: "/icons/icon.svg" });
    } catch {
      /* ignore: some browsers require a service worker for notifications */
    }
  }
}

export const seedThreads = [
  {
    id: "t1",
    title: "Nigeria Police Force",
    agencyId: "police",
    peer: "Lagos Command desk",
    messages: [
      {
        id: "m1",
        from: "agency",
        text: "This channel is for follow-up on public reports. Do not share evidence that puts you at risk.",
        at: "2026-08-18T08:00:00.000Z",
      },
    ],
  },
  {
    id: "t2",
    title: "Adaobi E.",
    agencyId: null,
    peer: "Neighbour",
    messages: [
      {
        id: "m2",
        from: "them",
        text: "Did you see the post about Allen Avenue?",
        at: "2026-08-18T20:10:00.000Z",
      },
    ],
  },
];
