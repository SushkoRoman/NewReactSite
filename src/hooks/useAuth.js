import { useState, useEffect } from "react";
import axios from "axios";

const AUTH_URL = import.meta.env.VITE_API_URL + "/api/auth";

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

  const saveSession = (email, token) => {
    localStorage.setItem("superFurnUser", email);
    if (token) {
      localStorage.setItem("superFurnToken", token);
    }
    setUser(email);
    window.dispatchEvent(new Event("authChange"));
  };

  const login = async (email, password) => {
    setError(null);
    if (!email || !password) {
      setError("Будь ласка, заповніть усі поля");
      return false;
    }

    setLoading(true);
    try {
      const response = await axios.post(`${AUTH_URL}/login`, {
        email,
        password,
      });
      saveSession(response.data.user.email, response.data.token);
      return true;
    } catch (err) {
      setError(
        err.response?.data?.message || "Помилка підключення до сервера",
      );
      return false;
    } finally {
      setLoading(false);
    }
  };

  const register = async (email, password, name) => {
    setError(null);
    if (!email || !password) {
      setError("Будь ласка, заповніть усі поля");
      return false;
    }

    setLoading(true);
    try {
      const response = await axios.post(`${AUTH_URL}/register`, {
        email,
        password,
        name,
      });
      saveSession(response.data.user.email, response.data.token);
      return true;
    } catch (err) {
      setError(
        err.response?.data?.message || "Помилка підключення до сервера",
      );
      return false;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem("superFurnUser");
    localStorage.removeItem("superFurnToken");
    setUser(null);
    window.dispatchEvent(new Event("authChange"));
  };

  return { user, login, register, logout, error, loading };
}

export default useAuth;
