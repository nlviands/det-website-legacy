
import { useIsAuthenticated } from "@azure/msal-react";
import { AdminRoute } from "@/components/auth/AdminRoute";

export default function AdminPage() {
  const isAuthenticated = useIsAuthenticated();

  return (
    <AdminRoute>
      <div className="container mx-auto p-4">
        <h1 className="text-2xl font-bold mb-4">Admin Dashboard</h1>
        {isAuthenticated ? (
          <p>Welcome to the admin dashboard!</p>
        ) : (
          <p>Please log in to access the admin dashboard.</p>
        )}
      </div>
    </AdminRoute>
  );
}
