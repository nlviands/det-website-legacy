
import { useIsAuthenticated, useMsal } from "@azure/msal-react";
import { Navigate } from "react-router-dom";

export const AdminRoute = ({ children }: { children: React.ReactNode }) => {
  const { instance } = useMsal();
  const isAuthenticated = useIsAuthenticated();

  if (!isAuthenticated) {
    instance.loginPopup({
      scopes: ["User.Read"]
    }).catch((error) => {
      console.error("Login failed:", error);
    });
    return <div>Opening login popup...</div>;
  }

  return <>{children}</>;
};
