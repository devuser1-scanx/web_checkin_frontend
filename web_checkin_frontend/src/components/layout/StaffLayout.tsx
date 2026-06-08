import { Outlet } from "react-router-dom";
import Logo from "../common/Logo";
import { useAuth } from "../../context/AuthContext";

export default function StaffLayout() {
  const { user, logout } = useAuth();

  return (
    <div className="scanx-page-bg min-h-screen">
      <header className="border-b border-white/10 bg-black/20">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <Logo />

          <div className="flex items-center gap-4">
            <div className="text-right text-sm text-white">
              <div className="font-semibold">{user?.fullName}</div>
              <div className="text-white/60">Staff</div>
            </div>

            <button
              onClick={logout}
              className="rounded-md bg-scanx-gold px-4 py-2 text-sm font-semibold text-white hover:bg-scanx-goldDark"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6 py-10">
        <Outlet />
      </main>
    </div>
  );
}