
import { useIsAuthenticated, useMsal } from "@azure/msal-react";
import { Navigate } from "react-router-dom";

export const AdminRoute = ({ children }: { children: React.ReactNode }) => {
  const { instance } = useMsal();
  const isAuthenticated = useIsAuthenticated();

  if (!isAuthenticated) {
    instance.loginPopup().catch((error) => {
      console.error("Login failed:", error);
    });
    return <div>Authenticating...</div>;
  }

  return <>{children}</>;
};
