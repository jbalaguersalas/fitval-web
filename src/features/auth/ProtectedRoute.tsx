import { Navigate, Outlet } from "react-router";
import { Loading } from "../../components/ui/Loading";
import { useCurrentUser } from "./useCurrentUser";

type ProtectedRouteProps = {
  role?: "member" | "staff";
};

// Solo deja pasar con sesión y, si se pide, con ese rol
export function ProtectedRoute({ role }: ProtectedRouteProps) {
  const { user, isLoading } = useCurrentUser();

  if (isLoading) {
    return <Loading text="Comprobando la sesión..." />;
  }
  // Sin sesión, o con un token que /me no acepta (caducado o falso)
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  if (role && user.role !== role) {
    return <Navigate to="/" replace />;
  }
  return <Outlet />;
}
