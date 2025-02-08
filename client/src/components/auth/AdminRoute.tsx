
import React from "react";
import { useIsAuthenticated, useMsal } from "@azure/msal-react";
import { loginRequest } from "@/lib/auth";

export const AdminRoute = ({ children }: { children: React.ReactNode }) => {
  const { instance } = useMsal();
  const isAuthenticated = useIsAuthenticated();
  const [loginAttempted, setLoginAttempted] = React.useState(false);

  React.useEffect(() => {
    const attemptLogin = async () => {
      if (!isAuthenticated && !loginAttempted) {
        setLoginAttempted(true);
        try {
          await instance.loginPopup(loginRequest);
        } catch (error) {
          console.error("Login failed:", error);
          setLoginAttempted(false);
        }
      }
    };
    
    attemptLogin();
  }, [isAuthenticated, instance, loginAttempted]);

  if (!isAuthenticated) {
    return (
      <div className="p-4">
        <button 
          onClick={() => setLoginAttempted(false)} 
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          Click here to login with Microsoft
        </button>
      </div>
    );
  }

  return <>{children}</>;
};
