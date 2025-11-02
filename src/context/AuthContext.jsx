import React, { createContext, useState } from 'react';
import authService from '../services/authService';

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  const login = async () => {
    try {
      const u = await authService.loginWithGoogle();
      setUser(u);
      return u;
    } catch (err) {
      console.error('Login failed:', err);
      alert('Google login not yet configured.');
    }
  };

  const logout = () => setUser(null);

  return <AuthContext.Provider value={{ user, login, logout }}>{children}</AuthContext.Provider>;
}
