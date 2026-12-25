import { useEffect, useState } from "react";
import {
  checkInApi,
  checkOutApi,
  getStaffStatusApi,
  type AttendanceStatus,
} from "../../api/staffApi";
import Button from "../../components/common/Button";
import {
  getLocalNow,
  getBrowserTimeZone,
  formatDateTime,
} from "../../utils/time";
import { useAuth } from "../../context/AuthContext";

export default function StaffDashboardPage() {
  const { user } = useAuth();

  const [status, setStatus] = useState<AttendanceStatus | null>(null);
  const [now, setNow] = useState(getLocalNow());
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [message, setMessage] = useState("");

  async function loadStatus() {
    try {
      const data = await getStaffStatusApi();
      setStatus(data);
    } catch (error) {
      console.error(error);
      setMessage("Failed to load attendance status.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadStatus();

    const timer = setInterval(() => {
      setNow(getLocalNow());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  async function handleCheckIn() {
    setMessage("");
    setActionLoading(true);

    try {
      await checkInApi();
      setMessage("Checked in successfully.");
      await loadStatus();
    } catch (error: any) {
      setMessage(error?.response?.data?.detail || "Check-in failed.");
    } finally {
      setActionLoading(false);
    }
  }

  async function handleCheckOut() {
    setMessage("");
    setActionLoading(true);

    try {
      await checkOutApi();
      setMessage("Checked out successfully.");
      await loadStatus();
    } catch (error: any) {
      setMessage(error?.response?.data?.detail || "Check-out failed.");
    } finally {
      setActionLoading(false);
    }
  }

  if (loading) {
    return (
      <div className="rounded-xl bg-scanx-cream p-8 text-center shadow-scanxCard">
        Loading attendance status...
      </div>
    );
  }

  const isCheckedIn = status?.is_checked_in;

  return (
    <div className="mx-auto max-w-2xl">
      <section className="rounded-xl bg-scanx-cream p-8 shadow-scanxCard">
        <h1 className="text-center text-3xl font-semibold text-scanx-dark">
          Welcome, {user?.fullName}
        </h1>

        <p className="mt-2 text-center text-sm text-scanx-muted">
          Your local time ({getBrowserTimeZone()}): {now}
        </p>

        <div
          className={`mt-8 rounded-xl border p-6 text-center ${
            isCheckedIn
              ? "border-green-200 bg-green-50"
              : "border-scanx-border bg-white"
          }`}
        >
          <p className="text-sm text-scanx-muted">Current Status</p>

          <h2
            className={`mt-2 text-4xl font-bold ${
              isCheckedIn ? "text-green-700" : "text-scanx-dark"
            }`}
          >
            {isCheckedIn ? "Checked In" : "Checked Out"}
          </h2>

          {isCheckedIn && (
            <p className="mt-4 text-sm text-scanx-muted">
              Checked in at: {formatDateTime(status?.check_in_at_utc, status?.display_timezone)}
            </p>
          )}
        </div>

        {message && (
          <div className="mt-6 rounded-md bg-white px-4 py-3 text-center text-sm text-scanx-dark">
            {message}
          </div>
        )}

        <div className="mt-8 grid">
          {isCheckedIn ? (
            <Button
              variant="danger"
              disabled={actionLoading}
              onClick={handleCheckOut}
            >
              {actionLoading ? "Processing..." : "Check Out"}
            </Button>
          ) : (
            <Button disabled={actionLoading} onClick={handleCheckIn}>
              {actionLoading ? "Processing..." : "Check In"}
            </Button>
          )}
        </div>
      </section>
    </div>
  );
}