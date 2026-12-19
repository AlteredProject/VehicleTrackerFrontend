import { Navigate, Outlet } from "react-router";
import  { getToken } from "./auth.js";

function ProtectedRoute() {
  const token = getToken();

  if (!token) {
    return <Navigate to="/login" replace />
  }

  return <Outlet />
}

export default ProtectedRoute;