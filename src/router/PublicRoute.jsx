import { useContext } from "react";
import { Navigate, Outlet } from "react-router-dom";
import UserLog from "../context/UserLog";

function PublicRoute() {
  const { isLoggedIn } = useContext(UserLog);

  return !isLoggedIn ? <Outlet /> : <Navigate to="/dashboard" replace />;
}

export default PublicRoute;