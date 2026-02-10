import React, { createContext, useEffect, useState } from "react";
import { login, logout, getUser } from "../services/authService";

export const AuthContext = createContext();

export function AuthProvider({ children }) {

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadUser();
  }, []);

  async function loadUser() {
    const stored = await getUser();
    setUser(stored);
    setLoading(false);
  }

  async function signIn(email, password) {
    const userData = await login(email, password);
    setUser(userData);
  }

  async function signOut() {
    await logout();
    setUser(null);
  }

  return (
    <AuthContext.Provider
      value={{ user, loading, signIn, signOut }}
    >
      {children}
    </AuthContext.Provider>
  );
}

