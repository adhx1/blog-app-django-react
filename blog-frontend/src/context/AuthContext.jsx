import React, { createContext, useState, useEffect } from "react";
import { jwtDecode } from "jwt-decode";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem("token") || null);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Decode token and load user
  useEffect(() => {
    if (!token) {
      setUser(null);
      setLoading(false);
      return;
    }

    try {
      const decoded = jwtDecode(token);
      setUser({
        id: decoded.user_id,
        username: decoded.username,
        email: decoded.email || "",
      });
    } catch (error) {
      console.error("Failed to decode token:", error);
      setUser(null);
    }

    setLoading(false);
  }, [token]);

  const login = (accessToken, refreshToken = null) => {
    localStorage.setItem("token", accessToken);
    if (refreshToken) {
      localStorage.setItem("refresh", refreshToken);
    }
    setToken(accessToken);
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("refresh");
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ token, user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
