import React, { createContext, useContext, useState, useEffect } from "react";
import axios from "axios";
import BASE_URL from "../utils/api";
import { jwtDecode } from "jwt-decode";

const AuthContext = createContext(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const storedToken = localStorage.getItem("token");
    if (storedToken) {
      setToken(storedToken);
      axios.defaults.headers.common["Authorization"] = `Bearer ${storedToken}`;

      try {
        const decoded = jwtDecode(storedToken);
        console.log("Decoded user from token:", decoded); // ✅ this will show role, etc.
        setUser({
          id: decoded.userId,
          role: decoded.role,
          email: decoded.email || "user@example.com", // optional if included
        });
      } catch (err) {
        console.error("Failed to decode token", err);
      }
    }
    setIsLoading(false);
  }, []);

  const login = async (email, password) => {
    const res = await fetch(`${BASE_URL}/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Login failed");

    // Save token and user to localStorage
    localStorage.setItem("token", data.token);
    localStorage.setItem("user", JSON.stringify(data.user));

    setUser(data.user);
  };


  const register = async (name, email, password) => {
    const res = await fetch(`${BASE_URL}/register`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name, email, password }),
    });

    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Registration failed");

    return true; // or you can return `data` if needed
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem("token");
    delete axios.defaults.headers.common["Authorization"];
  };

  const getProfile = async () => {
    const token = localStorage.getItem("token");

    const res = await fetch(`${BASE_URL}/profile`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await res.json();
    return data;
  };


  const value = {
    user,
    token,
    login,
    register,
    logout,
    isLoading,
    getProfile,
  };


  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
