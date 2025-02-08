import React from "react";
import { useIsAuthenticated, useMsal } from "@azure/msal-react";
import { loginRequest } from "@/lib/auth";

export const AdminRoute = ({ children }: { children: React.ReactNode }) => {
  const { instance } = useMsal();
  const isAuthenticated = useIsAuthenticated();

  const handleLogin = () => {
    instance.loginPopup(loginRequest).catch((error) => {
      console.error("Login failed:", error);
    });
  };

  const handleLogout = () => {
    instance.logoutPopup().catch((error) => {
      console.error("Logout failed:", error);
    });
  };

  if (!isAuthenticated) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <button 
          onClick={handleLogin}
          className="px-6 py-3 text-white bg-blue-600 rounded-md hover:bg-blue-700"
        >
          Sign in with Microsoft
        </button>
      </div>
    );
  }

  return (
    <div>
      <div className="absolute top-4 right-4">
        <button
          onClick={handleLogout}
          className="px-4 py-2 text-white bg-red-600 rounded-md hover:bg-red-700"
        >
          Sign Out
        </button>
      </div>
      {children}
    </div>
  );
};