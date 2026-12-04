import { Navigate, Outlet } from "react-router-dom";
import { useSelector } from "react-redux";
import type { RootState } from "../app/store";
export default function ProtectedLayout() {
  const { isAuthenticated, isCheckingAuth } = useSelector(
    (state: RootState) => state.auth,
  );
  if (isCheckingAuth) return <div>Checking auth...</div>;
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return <Outlet />;
}
