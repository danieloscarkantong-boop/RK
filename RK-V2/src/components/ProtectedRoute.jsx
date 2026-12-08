import { Navigate, Outlet, useLocation } from "react-router";
import { useStore } from "@/context/StoreContext";

export default function ProtectedRoute({ allowedRoles }) {
  const { currentUser } = useStore();
  const location = useLocation();

  if (!currentUser) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (allowedRoles && !allowedRoles.includes(currentUser.role)) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}
