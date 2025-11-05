// src/context/AuthContext.js
import React, { createContext, useState, useContext } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [configKey, setConfigKey] = useState('');

  const signIn = (email, password) => {
    // Mock authentication - in real app, this would be an API call
    if (email && password) {
      setCurrentUser({ email });
      localStorage.setItem('currentUser', JSON.stringify({ email }));
      return true;
    }
    return false;
  };

  const signUp = (email, password, confirmPassword) => {
    // Mock registration
    if (email && password && password === confirmPassword) {
      setCurrentUser({ email });
      localStorage.setItem('currentUser', JSON.stringify({ email }));
      return true;
    }
    return false;
  };

  const signOut = () => {
    setCurrentUser(null);
    setConfigKey('');
    localStorage.removeItem('currentUser');
    localStorage.removeItem('configKey');
  };

  const saveConfigKey = (key) => {
    if (key.length >= 100 && key.length <= 1000) {
      setConfigKey(key);
      localStorage.setItem('configKey', key);
      return true;
    }
    return false;
  };

  // Check for existing session on mount
  React.useEffect(() => {
    const storedUser = localStorage.getItem('currentUser');
    const storedKey = localStorage.getItem('configKey');
    
    if (storedUser) {
      setCurrentUser(JSON.parse(storedUser));
    }
    if (storedKey) {
      setConfigKey(storedKey);
    }
  }, []);

  const value = {
    currentUser,
    configKey,
    signIn,
    signUp,
    signOut,
    saveConfigKey
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};