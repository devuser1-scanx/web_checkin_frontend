import { useEffect, useState } from "react";
import {
  attendanceSummaryApi,
  currentlyCheckedInApi,
  listUsersApi,
  type AttendanceSummary,
  type CurrentlyCheckedInItem,
  type UserItem,
} from "../../api/adminApi";
import { formatDateTime } from "../../utils/time";

export default function AdminDashboardPage() {
  const [summary, setSummary] = useState<AttendanceSummary | null>(null);
  const [users, setUsers] = useState<UserItem[]>([]);
  const [checkedIn, setCheckedIn] = useState<CurrentlyCheckedInItem[]>([]);
  const [loading, setLoading] = useState(true);

  async function loadDashboard() {
    try {
      const [summaryData, usersData, checkedInData] = await Promise.all([
        attendanceSummaryApi(),
        listUsersApi(),
        currentlyCheckedInApi(),
      ]);

      setSummary(summaryData);
      setUsers(usersData);
      setCheckedIn(checkedInData);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadDashboard();
  }, []);

  if (loading) {
    return <div>Loading dashboard...</div>;
  }

  const activeUsers = users.filter((user) => user.status === "active").length;
  const bannedUsers = users.filter((user) => user.status === "banned").length;

  return (
    <div>
      <h1 className="text-3xl font-bold text-scanx-dark">Admin Dashboard</h1>
      <p className="mt-1 text-sm text-scanx-muted">
        ScanX employee attendance overview
      </p>

      <div className="mt-8 grid gap-5 md:grid-cols-4">
        <StatCard label="Total Users" value={users.length} />
        <StatCard label="Active Users" value={activeUsers} />
        <StatCard label="Banned Users" value={bannedUsers} />
        <StatCard
          label="Currently Checked In"
          value={summary?.currently_checked_in || 0}
        />
      </div>

      <section className="mt-8 rounded-xl bg-white p-6 shadow">
        <h2 className="text-xl font-semibold text-scanx-dark">
          Currently Checked-In Staff
        </h2>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-scanx-cream text-left">
                <th className="table-cell">Staff</th>
                <th className="table-cell">Username</th>
                <th className="table-cell">Check-In Time</th>
              </tr>
            </thead>

            <tbody>
              {checkedIn.length === 0 ? (
                <tr>
                  <td className="table-cell text-scanx-muted" colSpan={3}>
                    No staff currently checked in.
                  </td>
                </tr>
              ) : (
                checkedIn.map((item) => (
                  <tr key={item.session_id}>
                    <td className="table-cell">{item.staff_name}</td>
                    <td className="table-cell">{item.username}</td>
                    <td className="table-cell">
                      {formatDateTime(item.check_in_at_utc, item.display_timezone)}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

function StatCard({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-xl bg-white p-6 shadow">
      <p className="text-sm text-scanx-muted">{label}</p>
      <h2 className="mt-2 text-3xl font-bold text-scanx-dark">{value}</h2>
    </div>
  );
}