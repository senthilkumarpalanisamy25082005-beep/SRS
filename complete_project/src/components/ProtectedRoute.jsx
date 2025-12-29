import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useBooks } from '../context/BookContext';

const ProtectedRoute = ({ children }) => {
  const { currentMember } = useBooks();
  const location = useLocation();

  if (!currentMember) {
    return <Navigate to="/register" state={{ from: location }} replace />;
  }

  return children;
};

export default ProtectedRoute;