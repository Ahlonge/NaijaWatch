const KEYS = {
  posts: "nw_posts",
  users: "nw_users",
  session: "nw_session",
  threads: "nw_threads",
  theme: "nw_theme",
  drafts: "nw_drafts",
};

function read(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function write(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

export const storage = {
  getPosts: (seed) => {
    const existing = read(KEYS.posts, null);
    if (existing) return existing;
    write(KEYS.posts, seed);
    return seed;
  },
  setPosts: (posts) => write(KEYS.posts, posts),
  getUsers: (seed) => {
    const existing = read(KEYS.users, null);
    if (existing) return existing;
    write(KEYS.users, seed);
    return seed;
  },
  setUsers: (users) => write(KEYS.users, users),
  getSession: () => read(KEYS.session, null),
  setSession: (user) => write(KEYS.session, user),
  clearSession: () => localStorage.removeItem(KEYS.session),
  getThreads: (seed) => {
    const existing = read(KEYS.threads, null);
    if (existing) return existing;
    write(KEYS.threads, seed);
    return seed;
  },
  setThreads: (threads) => write(KEYS.threads, threads),
  getTheme: () => localStorage.getItem(KEYS.theme) || "dark",
  setTheme: (theme) => localStorage.setItem(KEYS.theme, theme),
  getDraft: () => read(KEYS.drafts, null),
  setDraft: (draft) => write(KEYS.drafts, draft),
};
