import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Logo from "../components/common/Logo";
import Button from "../components/common/Button";
import Input from "../components/common/Input";
import { loginApi } from "../api/authApi";
import { useAuth } from "../context/AuthContext";

export default function LoginPage() {
  const navigate = useNavigate();
  const { loginUser } = useAuth();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setError("");
    setLoading(true);

    try {
      const data = await loginApi({
        username,
        password,
      });

      loginUser(data.access_token, {
        id: data.user_id,
        username: data.username,
        fullName: data.full_name,
        role: data.role,
      });

      if (data.role === "admin") {
        navigate("/admin/dashboard");
      } else {
        navigate("/staff/dashboard");
      }
    } catch (err) {
      console.error(err);
      setError("Invalid username or password.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="scanx-page-bg flex min-h-screen items-center justify-center p-5">
      <section className="w-full max-w-[500px] rounded-xl bg-scanx-cream p-10 shadow-scanxCard md:p-[60px]">
        <div className="mb-10 flex justify-center">
          <Logo />
        </div>

        <h1 className="mb-2 text-center text-[28px] font-semibold text-scanx-dark">
          Employee Check-In
        </h1>

        <p className="mb-10 text-center text-[15px] text-scanx-muted">
          Sign in to continue to ScanX attendance panel
        </p>

        {error && (
          <div className="mb-5 rounded-md bg-scanx-dangerBg px-4 py-3 text-sm text-scanx-danger">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin}>
          <Input
            label="Username"
            value={username}
            required
            placeholder="Enter username"
            onChange={setUsername}
          />

          <Input
            label="Password"
            type="password"
            value={password}
            required
            placeholder="Enter password"
            onChange={setPassword}
          />

          <div className="mt-2 grid">
            <Button type="submit" disabled={loading}>
              {loading ? "Signing in..." : "Sign In"}
            </Button>
          </div>
        </form>
      </section>
    </main>
  );
}