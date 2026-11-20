import { useState } from "react";

const INITIAL_MESSAGES = [
  {
    id: 1,
    sender: "Police Complaint Response Unit (CRU)",
    badge: "Official Agency Alert",
    title: "Action Initiated on Report #NW-8942",
    time: "10 mins ago",
    read: false,
    content: "Officers from the Lagos State Command have been dispatched to investigate the illegal expressway checkpoint reported in Ikeja. Escalation code assigned.",
    category: "Updates"
  },
  {
    id: 2,
    sender: "NAFDAC Rapid Response",
    badge: "Public Advisory",
    title: "Seizure Alert: Kano Warehouse Raid",
    time: "2 hours ago",
    read: false,
    content: "Following verified community tips in Kano Municipal, officers have secured the unapproved packaging facility. Thank you for maintaining vigilance.",
    category: "Advisories"
  },
  {
    id: 3,
    sender: "NaijaWatch System Guard",
    badge: "Security & Encryption",
    title: "Whistleblower Identity Protected",
    time: "Yesterday",
    read: true,
    content: "Your latest submission was processed via 1-Tap Whistleblower mode. Metadata hashes were successfully scrubbed before forwarding to agency portals.",
    category: "System"
  }
];

export default function InboxPage() {
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [activeFilter, setActiveFilter] = useState("All");

  const markAsRead = (id) => {
    setMessages((prev) =>
      prev.map((m) => (m.id === id ? { ...m, read: true } : m))
    );
  };

  const filteredMessages =
    activeFilter === "All"
      ? messages
      : activeFilter === "Unread"
      ? messages.filter((m) => !m.read)
      : messages.filter((m) => m.category === activeFilter);

  return (
    <div className="min-h-[calc(100dvh-4rem)] bg-ng-950 text-white px-4 py-8">
      <div className="max-w-3xl mx-auto space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-extrabold text-white">Citizen Dispatch & Inbox</h1>
          <p className="text-sm text-white/70 mt-1">
            Track official agency responses, investigation status updates, and security advisories.
          </p>
        </div>

        {/* Filter Bar */}
        <div className="flex items-center space-x-2 border-b border-white/10 pb-4 overflow-x-auto scrollbar-none">
          {["All", "Unread", "Updates", "Advisories", "System"].map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition whitespace-nowrap ${
                activeFilter === filter
                  ? "bg-emerald-500 text-white shadow-lg"
                  : "bg-white/5 text-white/70 hover:bg-white/10"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Message Feed */}
        <div className="space-y-4">
          {filteredMessages.length > 0 ? (
            filteredMessages.map((msg) => (
              <div
                key={msg.id}
                onClick={() => markAsRead(msg.id)}
                className={`cursor-pointer rounded-2xl border p-5 transition backdrop-blur-md ${
                  msg.read
                    ? "bg-black/30 border-white/10 opacity-75"
                    : "bg-black/60 border-emerald-500/40 shadow-lg shadow-emerald-500/5"
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <div className="flex items-center space-x-2">
                    {!msg.read && (
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                    )}
                    <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-md border border-emerald-500/20">
                      {msg.sender}
                    </span>
                  </div>
                  <span className="text-[10px] text-white/50">{msg.time}</span>
                </div>

                <h2 className="text-base font-bold text-white mb-1">{msg.title}</h2>
                <p className="text-xs text-white/80 leading-relaxed">{msg.content}</p>

                <div className="mt-3 pt-3 border-t border-white/5 flex items-center justify-between text-[10px] text-white/40">
                  <span>Category: {msg.category}</span>
                  <span>{msg.read ? "Read" : "Tap to mark as read"}</span>
                </div>
              </div>
            ))
          ) : (
            <div className="rounded-2xl border border-white/10 bg-black/40 p-8 text-center text-white/60 text-xs">
              No messages found in <strong>{activeFilter}</strong>.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}