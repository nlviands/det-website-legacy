
import React from "react";
import { useIsAuthenticated, useMsal } from "@azure/msal-react";
import { Navigate } from "react-router-dom";

export const AdminRoute = ({ children }: { children: React.ReactNode }) => {
  const { instance } = useMsal();
  const isAuthenticated = useIsAuthenticated();
  const [isAuthenticating, setIsAuthenticating] = React.useState(false);

  React.useEffect(() => {
    if (!isAuthenticated && !isAuthenticating) {
      setIsAuthenticating(true);
      instance.loginPopup({
        scopes: ["User.Read"],
        prompt: "select_account"
      }).catch((error) => {
        console.error("Login failed:", error);
      }).finally(() => {
        setIsAuthenticating(false);
      });
    }
  }, [isAuthenticated, instance, isAuthenticating]);

  if (!isAuthenticated) {
    return <div>Authenticating with Microsoft Azure AD...</div>;
  }

  return <>{children}</>;
};
