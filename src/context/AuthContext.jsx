import { createContext, useContext, useMemo, useState } from "react";
import { MOCK_USERS } from "../data/mock";
import { storage } from "../utils/storage";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [users, setUsers] = useState(() => storage.getUsers(MOCK_USERS));
  const [user, setUser] = useState(() => storage.getSession());

  const register = ({ name, email, password }) => {
    if (users.some((u) => u.email.toLowerCase() === email.toLowerCase())) {
      return { ok: false, error: "An account with that email already exists." };
    }
    const next = {
      id: `u${Date.now()}`,
      name: name.trim(),
      email: email.trim().toLowerCase(),
      password,
    };
    const list = [...users, next];
    setUsers(list);
    storage.setUsers(list);
    const session = { id: next.id, name: next.name, email: next.email };
    setUser(session);
    storage.setSession(session);
    return { ok: true };
  };

  const login = ({ email, password }) => {
    const found = users.find(
      (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    );
    if (!found) return { ok: false, error: "Incorrect email or password." };
    const session = { id: found.id, name: found.name, email: found.email };
    setUser(session);
    storage.setSession(session);
    return { ok: true };
  };

  const logout = () => {
    setUser(null);
    storage.clearSession();
  };

  const value = useMemo(() => ({ user, users, register, login, logout }), [user, users]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
