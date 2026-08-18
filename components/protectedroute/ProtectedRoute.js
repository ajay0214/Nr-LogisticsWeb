import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { hasRequiredRole, getHomeRouteByRole } from "../utils/auth";
import styled from "styled-components";

const LoadingContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  height: 100vh;
  background: ${({ theme }) => theme.colors.lightBg || "#F7F9FC"};
  font-family: ${({ theme }) => theme.fonts.body || "sans-serif"};
`;

const Spinner = styled.div`
  border: 4px solid rgba(153, 189, 92, 0.1);
  border-top: 4px solid ${({ theme }) => theme.colors.primary || "#99bd5c"};
  border-radius: 50%;
  width: 45px;
  height: 45px;
  animation: spin 1s linear infinite;

  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`;

const LoadingText = styled.p`
  margin-top: 16px;
  font-size: 14px;
  color: ${({ theme }) => theme.colors.grayText || "#666666"};
  font-weight: 500;
  letter-spacing: 0.5px;
`;

export const ProtectedRoute = ({ children, allowedRoles }) => {
  const { currentUser, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <LoadingContainer>
        <Spinner />
        <LoadingText>Verifying authentication...</LoadingText>
      </LoadingContainer>
    );
  }

  if (!currentUser) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (allowedRoles && !hasRequiredRole(currentUser.role, allowedRoles)) {
    const fallbackPath = getHomeRouteByRole(currentUser.role);
    return <Navigate to={fallbackPath} replace />;
  }

  return children;
};
export default ProtectedRoute;
