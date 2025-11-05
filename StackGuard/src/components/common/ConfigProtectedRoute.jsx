// src/components/common/ConfigProtectedRoute.js
import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const ConfigProtectedRoute = ({ children }) => {
  const { currentUser, configKey } = useAuth();
  
  if (!currentUser) {
    return <Navigate to="/" replace />;
  }
  
  if (!configKey) {
    return <Navigate to="/configuration" replace />;
  }
  
  return children;
};

export default ConfigProtectedRoute;