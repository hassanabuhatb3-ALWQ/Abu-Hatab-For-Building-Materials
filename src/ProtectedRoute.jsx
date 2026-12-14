
import { Navigate, useLocation } from "react-router-dom";
import useAuth from "./Hooks/useAuth";

function ProtectedRoute({ children }) {
  const { user } = useAuth();
  const location = useLocation();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (user.role === "admin") {
    return children;
  }

  if (user.role === "employee") {
    const allowedPages = [
      "/dashboard",
      "/dashboard/products",
      "/dashboard/categories",
      "/dashboard/inventory",
      "/dashboard/orders",
      "/dashboard/offers",
    ];

    if (allowedPages.includes(location.pathname)) {
      return children;
    }

    return <Navigate to="/dashboard" replace />;
  }

  return <Navigate to="/" replace />;
}

export default ProtectedRoute;
