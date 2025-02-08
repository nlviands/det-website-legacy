
import React, { useEffect, useState } from "react";
import { useIsAuthenticated, useMsal } from "@azure/msal-react";
import { loginRequest } from "@/lib/auth";

export const AdminRoute = ({ children }: { children: React.ReactNode }) => {
  const { instance, accounts } = useMsal();
  const isAuthenticated = useIsAuthenticated();
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const checkAdmin = async () => {
      if (isAuthenticated && accounts[0]) {
        try {
          const response = await fetch(`/api/user-groups?userId=${accounts[0].localAccountId}`);
          const userGroups = await response.json();
          setIsAdmin(userGroups.some(ug => ug.groupId === 1)); // Assuming group ID 1 is admin
        } catch (error) {
          console.error("Failed to check admin status:", error);
          setIsAdmin(false);
        }
      }
    };
    checkAdmin();
  }, [isAuthenticated, accounts]);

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

  if (!isAdmin) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-red-600">You do not have admin access.</p>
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
