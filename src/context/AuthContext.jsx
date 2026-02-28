import React, { createContext, useContext, useState, useEffect } from "react";
import API from "../services/api";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // =========================
  // LOAD USER FROM LOCALSTORAGE
  // =========================
  useEffect(() => {
    const storedUser = localStorage.getItem("user");

    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }

    setLoading(false);
  }, []);

  // =========================
  // LOGIN
  // =========================
  const login = async (email, password, role) => {
    try {
      const res = await API.post("/auth/login", {
        email,
        password,
        role
      });

      const { token, user } = res.data;

      if (!token || !user) {
        throw new Error("Invalid response from server");
      }

      // 🔥 SAVE DATA
      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));

      setUser(user);

      return user;

    } catch (err) {
      console.error("LOGIN ERROR:", err.response?.data || err.message);
      throw err;
    }
  };

  // =========================
  // REGISTER
  // =========================
  const register = async (data) => {
    try {
      const res = await API.post("/auth/register", data);

      const { token, user } = res.data;

      if (!token || !user) {
        throw new Error("Invalid response from server");
      }

      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));

      setUser(user);

      return user;

    } catch (err) {
      console.error("REGISTER ERROR:", err.response?.data || err.message);
      throw err;
    }
  };

  // =========================
  // LOGOUT
  // =========================
  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        register,
        logout,
        isAuthenticated: !!user,
        loading
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }

  return context;
}