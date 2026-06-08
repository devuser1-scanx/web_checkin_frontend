import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type { UserRole } from "../api/authApi";
import { meApi } from "../api/authApi";
import {
  clearAuthStorage,
  getToken,
  getUser,
  saveToken,
  saveUser,
  type StoredUser,
} from "../utils/storage";

type AuthContextType = {
  user: StoredUser | null;
  token: string | null;
  loading: boolean;
  isAuthenticated: boolean;
  loginUser: (token: string, user: StoredUser) => void;
  logout: () => void;
  hasRole: (role: UserRole) => boolean;
};

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<StoredUser | null>(getUser());
  const [token, setToken] = useState<string | null>(getToken());
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function verifyUser() {
      const existingToken = getToken();

      if (!existingToken) {
        setLoading(false);
        return;
      }

      try {
        const currentUser = await meApi();

        const storedUser: StoredUser = {
          id: currentUser.id,
          username: currentUser.username,
          fullName: currentUser.full_name,
          role: currentUser.role,
        };

        saveUser(storedUser);
        setUser(storedUser);
        setToken(existingToken);
      } catch {
        clearAuthStorage();
        setUser(null);
        setToken(null);
      } finally {
        setLoading(false);
      }
    }

    verifyUser();
  }, []);

  function loginUser(newToken: string, newUser: StoredUser) {
    saveToken(newToken);
    saveUser(newUser);
    setToken(newToken);
    setUser(newUser);
  }

  function logout() {
    clearAuthStorage();
    setToken(null);
    setUser(null);
    window.location.href = "/login";
  }

  function hasRole(role: UserRole) {
    return user?.role === role;
  }

  const value = useMemo(
    () => ({
      user,
      token,
      loading,
      isAuthenticated: Boolean(token && user),
      loginUser,
      logout,
      hasRole,
    }),
    [user, token, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
}