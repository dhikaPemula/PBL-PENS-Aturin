import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from './AuthContext';

const PublicRoute = ({ children }) => {
  const { isAuthenticated, isLoading } = useAuth();

  // Show loading while auth status is being determined
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  // If user is authenticated, redirect to default protected route (/)
  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  // Otherwise render children (public pages)
  return children;
};

export default PublicRoute;
