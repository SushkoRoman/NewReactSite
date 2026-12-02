import { useState } from "react";

export function useAuth() {
  const [user, setUser] = useState(() => {
    return localStorage.getItem("superFurnUser") || null;
  });
  const [error, setError] = useState(null);

  const login = (email, password) => {
    setError(null);
    if (!email || !password) {
      setError("Будь ласка, заповніть усі поля");
      return false;
    }
    localStorage.setItem("superFurnUser", email);
    setUser(email);
    return true;
  };

  const logout = () => {
    localStorage.removeItem("superFurnUser");
    setUser(null);
  };

  return { user, login, logout, error };
}

export default useAuth;
