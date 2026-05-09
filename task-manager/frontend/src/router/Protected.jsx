import React from 'react';
import { Navigate } from 'react-router-dom';
import { getStoredToken } from '../hooks/useAuth';

export default function Protected({ children }) {
  const token = getStoredToken();
  if (!token) return <Navigate to="/login" replace />;
  return children;
}

