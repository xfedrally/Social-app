import React, { createContext, useEffect, useState } from "react";

export const AuthContext = createContext();

export default function AuthConTextProvider({ children }) {
  const [Token, setToken] = useState(null);

  useEffect(() => {
    if (localStorage.getItem("userToken") !== null) {
      setToken(localStorage.getItem("userToken"));
    }
  }, []);

  return (
    <>
      <AuthContext.Provider value={{ Token, setToken }}>
        {children}
      </AuthContext.Provider>
    </>
  );
}
