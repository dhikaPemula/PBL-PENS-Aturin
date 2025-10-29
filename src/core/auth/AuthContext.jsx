import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Cek apakah user sudah login dengan memeriksa token di localStorage
    const checkAuthStatus = () => {
      const token = localStorage.getItem('token');
      if (token) {
        // Opsional: Validasi token dengan backend
        setIsAuthenticated(true);
      } else {
        setIsAuthenticated(false);
      }
      setIsLoading(false);
    };

    checkAuthStatus();
  }, []);

  const login = (token) => {
    // Reset banner dismissal untuk session baru
    const keysToRemove = [];
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key && key.startsWith('google_calendar_banner_dismissed_')) {
        keysToRemove.push(key);
      }
    }
    keysToRemove.forEach(key => localStorage.removeItem(key));
    
    localStorage.setItem('token', token);
    setIsAuthenticated(true);
    
    // Trigger custom event untuk banner reset
    window.dispatchEvent(new CustomEvent('userLoggedIn', { detail: { token } }));
  };

  const logout = () => {
    localStorage.removeItem('token');
    setIsAuthenticated(false);
    
    // Trigger custom event untuk cleanup
    window.dispatchEvent(new CustomEvent('userLoggedOut'));
  };

  const value = {
    isAuthenticated,
    isLoading,
    login,
    logout
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};