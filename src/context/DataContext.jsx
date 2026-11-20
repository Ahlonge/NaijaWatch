import { createContext, useContext, useMemo, useState } from "react";
import { MOCK_POSTS } from "../data/mock";
import { storage } from "../utils/storage";
import { seedThreads, simulatePush } from "../utils/notifications";

const DataContext = createContext(null);

export function DataProvider({ children }) {
  const [posts, setPosts] = useState(() => storage.getPosts(MOCK_POSTS));
  const [threads, setThreads] = useState(() => storage.getThreads(seedThreads));
  const [toasts, setToasts] = useState([]);

  const persistPosts = (next) => {
    setPosts(next);
    storage.setPosts(next);
  };

  const persistThreads = (next) => {
    setThreads(next);
    storage.setThreads(next);
  };

  const addToast = (message) => {
    const id = Date.now();
    setToasts((t) => [...t, { id, message }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 4000);
  };

  const addPost = (post) => {
    const next = [post, ...posts];
    persistPosts(next);
    const title = "NaijaWatch — new report";
    const body = `${post.category} in ${post.state}: ${post.title}`;
    simulatePush({ title, body });
    addToast(`Agencies notified: ${post.agencyName}`);
    return post;
  };

  const addComment = (postId, comment) => {
    persistPosts(
      posts.map((p) => (p.id === postId ? { ...p, comments: [...p.comments, comment] } : p))
    );
  };

  const votePost = (postId, userId, value) => {
    persistPosts(
      posts.map((p) => {
        if (p.id !== postId) return p;
        const prev = p.voterIds?.[userId];
        const votes = { ...p.votes };
        if (prev === value) return p;
        if (prev) votes[prev] = Math.max(0, votes[prev] - 1);
        votes[value] = (votes[value] || 0) + 1;
        return { ...p, votes, voterIds: { ...p.voterIds, [userId]: value } };
      })
    );
  };

  const sendMessage = (threadId, text, from = "me") => {
    persistThreads(
      threads.map((t) =>
        t.id === threadId
          ? {
              ...t,
              messages: [
                ...t.messages,
                { id: `m${Date.now()}`, from, text, at: new Date().toISOString() },
              ],
            }
          : t
      )
    );
  };

  const startThread = ({ title, peer, agencyId }) => {
    const thread = {
      id: `t${Date.now()}`,
      title,
      peer,
      agencyId,
      messages: [],
    };
    persistThreads([thread, ...threads]);
    return thread;
  };

  const value = useMemo(
    () => ({
      posts,
      threads,
      toasts,
      addPost,
      addComment,
      votePost,
      sendMessage,
      startThread,
      addToast,
    }),
    [posts, threads, toasts]
  );

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
}

export function useData() {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error("useData must be used within DataProvider");
  return ctx;
}
