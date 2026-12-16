import { Navigate, Outlet } from "react-router";
import { useAuth } from "../context/AuthContext";

export default function PublicOnlyRoute() {
  const { user, status } = useAuth();
  if (status === "loading") return <p className="center-page">Loading...</p>;
  return user ? <Navigate to="/dashboard" replace /> : <Outlet />;
}