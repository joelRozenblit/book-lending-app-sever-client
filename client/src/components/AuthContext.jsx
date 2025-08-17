import { createContext, useState, useEffect } from "react";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [userEmail, setUserEmail] = useState(null);

  useEffect(() => {
    if (token) {
      localStorage.setItem("token", token);
      // TODO: fetch user data אם תרצה
    } else {
      localStorage.removeItem("token");
      setUserEmail(null);
    }
  }, [token]);

  const login = (token, email) => {
    setToken(token);
    setUserEmail(email);
  };

  const logout = () => {
    setToken(null);
    setUserEmail(null);
  };

  return (
    <AuthContext.Provider value={{ token, userEmail, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
