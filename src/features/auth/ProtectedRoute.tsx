import { Navigate, Outlet } from "react-router";
import { Loading } from "../../components/ui/Loading";
import { useCurrentUser } from "./useCurrentUser";

type ProtectedRouteProps = {
  role?: "member" | "staff";
};

// Solo deja pasar con sesión y, si se pide, con ese rol
export function ProtectedRoute({ role }: ProtectedRouteProps) {
  const { token, user, isLoading } = useCurrentUser();

  if (!token) {
    return <Navigate to="/login" replace />;
  }
  if (isLoading) {
    return <Loading text="Comprobando la sesión..." />;
  }
  if (!user) {
    // Hay token pero /me no lo acepta (caducado o falso): a entrar otra vez
    return <Navigate to="/login" replace />;
  }
  if (role && user.role !== role) {
    return <Navigate to="/" replace />;
  }
  return <Outlet />;
}
