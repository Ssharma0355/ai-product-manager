import { useContext } from "react";
import { Navigate, Outlet } from "react-router-dom";
import UserLog from "../context/UserLog";

function ProtectedRoute() {
  const { isLoggedIn } = useContext(UserLog);

  return isLoggedIn ? <Outlet /> : <Navigate to="/login" replace />;
}

export default ProtectedRoute;