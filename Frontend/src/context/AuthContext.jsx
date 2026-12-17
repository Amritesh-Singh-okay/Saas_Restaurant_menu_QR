import { useEffect, useState } from "react";
import { jwtDecode } from "jwt-decode";
import { AuthContext } from "./useAuth";

function session(token) {
  if (!token) return null;
  try {
    const user = jwtDecode(token);
    if (user.exp && user.exp * 1000 < Date.now()) return null;
    return { token, user };
  } catch {
    return null;
  }
}

export function AuthProvider({ children }) {
  const [current, setCurrent] = useState(() => session(localStorage.getItem("token")));

  useEffect(() => {
    if (!current) localStorage.removeItem("token");
  }, [current]);

  function logout() {
    localStorage.removeItem("token");
    setCurrent(null);
  }

  function login(token) {
    const next = session(token);
    if (!next) throw new Error("Your session is invalid. Please log in again.");
    localStorage.setItem("token", token);
    setCurrent(next);
  }

  return (
    <AuthContext.Provider value={{ ...current, login, logout, isAuthenticated: !!current }}>
      {children}
    </AuthContext.Provider>
  );
}
