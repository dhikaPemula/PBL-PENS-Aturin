import React, { createContext, useContext, useState, useEffect } from 'react';
import { getCurrentUserPreference } from '../services/api/user_preference_api_service';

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
  const [showUserPreference, setShowUserPreference] = useState(false);

  // Function to check user preference
  const checkUserPreference = async () => {
    try {
      const userPreference = await getCurrentUserPreference();
      console.log('User preference check result:', userPreference);
      if (!userPreference) {
        // User doesn't have preference yet, show popup
        console.log('No user preference found, showing preference modal');
        setShowUserPreference(true);
      } else {
        console.log('User preference exists, no need to show modal');
        setShowUserPreference(false);
      }
    } catch (error) {
      console.error('Error checking user preference:', error);
      // If there's an error (like 404), assume no preference exists
      if (error.response?.status === 404) {
        console.log('User preference not found (404), showing preference modal');
        setShowUserPreference(true);
      }
    }
  };

  useEffect(() => {
    // Cek apakah user sudah login dengan memeriksa token di localStorage
    const checkAuthStatus = async () => {
      const token = localStorage.getItem('token');
      if (token) {
        // Opsional: Validasi token dengan backend
        setIsAuthenticated(true);
        // Check user preference after authentication
        await checkUserPreference();
      } else {
        setIsAuthenticated(false);
      }
      setIsLoading(false);
    };

    checkAuthStatus();

    // Listen to global login/logout events as a fallback when other parts
    // of the app modify localStorage directly or dispatch events.
    const onUserLoggedOut = () => {
      localStorage.removeItem('token');
      setIsAuthenticated(false);
      setShowUserPreference(false);
    };

    const onUserLoggedIn = async (e) => {
      // Optionally read token from event detail
      const token = e?.detail?.token || localStorage.getItem('token');
      if (token) {
        setIsAuthenticated(true);
        await checkUserPreference();
      }
    };

    window.addEventListener('userLoggedOut', onUserLoggedOut);
    window.addEventListener('userLoggedIn', onUserLoggedIn);

    return () => {
      window.removeEventListener('userLoggedOut', onUserLoggedOut);
      window.removeEventListener('userLoggedIn', onUserLoggedIn);
    };
  }, []);

  const login = async (token) => {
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
    
    // Check user preference after login
    await checkUserPreference();
    
    // Trigger custom event untuk banner reset
    window.dispatchEvent(new CustomEvent('userLoggedIn', { detail: { token } }));
  };

  const logout = () => {
    localStorage.removeItem('token');
    setIsAuthenticated(false);
    setShowUserPreference(false);
    
    // Trigger custom event untuk cleanup
    window.dispatchEvent(new CustomEvent('userLoggedOut'));
  };

  const hideUserPreference = () => {
    setShowUserPreference(false);
  };

  const value = {
    isAuthenticated,
    isLoading,
    login,
    logout,
    showUserPreference,
    hideUserPreference
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};