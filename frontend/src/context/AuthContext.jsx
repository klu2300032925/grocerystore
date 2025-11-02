import React, { createContext, useContext, useState, useEffect } from 'react';
import { authService } from '../services/authService';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      authService.verifyToken(token)
        .then(userData => setUser(userData))
        .catch(() => localStorage.removeItem('token'))
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, []);

  const login = async (username, password) => {
    try {
      const response = await authService.login(username, password);
      if (response.user && response.token) {
        setUser(response.user);
        localStorage.setItem('token', response.token);
        return { success: true };
      } else {
        return { success: false, error: response.message };
      }
    } catch (err) {
      console.error(err);
      return { success: false, error: 'Network error: could not connect to backend.' };
    }
  };

  const signup = async (userData) => {
    try {
      const response = await authService.signup(userData);
      if (response.user && response.token) {
        setUser(response.user);
        localStorage.setItem('token', response.token);
        return { success: true };
      } else {
        return { success: false, error: response.message };
      }
    } catch (err) {
      console.error(err);
      return { success: false, error: 'Network error: could not connect to backend.' };
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('token');
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};
