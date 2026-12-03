import { useState, useEffect } from "react";
import axios from "axios";

const USERS_URL = "http://localhost:3001/users";

export function useAuth() {
  const [user, setUser] = useState(() => {
    return localStorage.getItem("superFurnUser") || null;
  });
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const syncAuth = () => {
      setUser(localStorage.getItem("superFurnUser") || null);
    };
    window.addEventListener("authChange", syncAuth);
    window.addEventListener("storage", syncAuth);
    return () => {
      window.removeEventListener("authChange", syncAuth);
      window.removeEventListener("storage", syncAuth);
    };
  }, []);

  const login = async (email, password) => {
    setError(null);
    if (!email || !password) {
      setError("Будь ласка, заповніть усі поля");
      return false;
    }

    setLoading(true);
    try {
      const response = await axios.get(USERS_URL, { params: { email } });
      if (response.data.length === 0) {
        await axios.post(USERS_URL, {
          email,
          name: email.split("@")[0],
        });
      }
    } catch {
      // Fallback: якщо json-server не запущений, авторизація працює локально
    } finally {
      setLoading(false);
    }

    localStorage.setItem("superFurnUser", email);
    setUser(email);
    window.dispatchEvent(new Event("authChange"));
    return true;
  };

  const logout = () => {
    localStorage.removeItem("superFurnUser");
    setUser(null);
    window.dispatchEvent(new Event("authChange"));
  };

  return { user, login, logout, error, loading };
}

export default useAuth;
