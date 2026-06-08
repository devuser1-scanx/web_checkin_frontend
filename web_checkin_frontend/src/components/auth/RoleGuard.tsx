import { Navigate } from "react-router-dom";
import type { UserRole } from "../../api/authApi";
import { useAuth } from "../../context/AuthContext";

export default function RoleGuard({
  role,
  children,
}: {
  role: UserRole;
  children: React.ReactNode;
}) {
  const { user } = useAuth();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (user.role !== role) {
    if (user.role === "admin") {
      return <Navigate to="/admin/dashboard" replace />;
    }

    return <Navigate to="/staff/dashboard" replace />;
  }

  return <>{children}</>;
}