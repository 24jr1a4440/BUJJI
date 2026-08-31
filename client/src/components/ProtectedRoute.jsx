import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Spinner from "./Spinner";

function ProtectedRoute() {
  const { currentUser, loading } = useAuth();
  const bypassAuthForDevelopment =
    import.meta.env.DEV && import.meta.env.VITE_DEV_BYPASS_AUTH === "true";

  if (bypassAuthForDevelopment) {
    return <Outlet />;
  }

  if (loading) {
    // Show a loading spinner while checking auth status
    return <Spinner />;
  }

  if (!currentUser) {
    // If the user is not logged in, redirect them to the login page
    return <Navigate to="/login" replace />;
  }

  // If the user is logged in, render the nested layout and routes
  return <Outlet />;
}

export default ProtectedRoute;
