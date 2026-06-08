import { Link, NavLink, Outlet } from "react-router-dom";
import Logo from "../common/Logo";
import { useAuth } from "../../context/AuthContext";

export default function AdminLayout() {
  const { user, logout } = useAuth();

  const navClass = ({ isActive }: { isActive: boolean }) =>
    `rounded-md px-4 py-2 text-sm font-medium ${
      isActive
        ? "bg-scanx-gold text-white"
        : "text-scanx-dark hover:bg-white"
    }`;

  return (
    <div className="min-h-screen bg-[#f7f3eb]">
      <header className="border-b border-scanx-border bg-scanx-cream">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link to="/admin/dashboard">
            <Logo />
          </Link>

          <div className="flex items-center gap-4">
            <div className="text-right text-sm">
              <div className="font-semibold text-scanx-dark">
                {user?.fullName}
              </div>
              <div className="text-scanx-muted">Admin</div>
            </div>

            <button
              onClick={logout}
              className="rounded-md bg-scanx-dark px-4 py-2 text-sm font-semibold text-white hover:bg-black"
            >
              Logout
            </button>
          </div>
        </div>

        <nav className="mx-auto flex max-w-7xl gap-2 px-6 pb-4">
          <NavLink to="/admin/dashboard" className={navClass}>
            Dashboard
          </NavLink>
          <NavLink to="/admin/users" className={navClass}>
            Users
          </NavLink>
          <NavLink to="/admin/attendance" className={navClass}>
            Attendance
          </NavLink>
        </nav>
      </header>

      <main className="mx-auto max-w-7xl px-6 py-8">
        <Outlet />
      </main>
    </div>
  );
}