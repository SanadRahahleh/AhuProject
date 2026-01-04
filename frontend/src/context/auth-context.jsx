import React, { useState, createContext, useContext, useEffect } from "react";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = sessionStorage.getItem("eduscope_token");
    if (token) {
      try {
        const userData = JSON.parse(atob(token.split(".")[1]));
        setUser(userData);
      } catch (e) {
        sessionStorage.removeItem("eduscope_token");
      }
    }
    setLoading(false);
  }, []);

  const login = (email, password) => {
    const mockToken =
      btoa(JSON.stringify({ header: true })) +
      "." +
      btoa(JSON.stringify({ email, role: "admin", exp: Date.now() + 3600000 }));
    sessionStorage.setItem("eduscope_token", mockToken);
    setUser({ email, role: "admin" });
    return Promise.resolve();
  };

  const logout = () => {
    sessionStorage.removeItem("eduscope_token");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
