import { useEffect, useState } from "react";
import {
  listAttendanceApi,
  listUsersApi,
  type AttendanceItem,
  type UserItem,
} from "../../api/adminApi";
import Button from "../../components/common/Button";
import { formatDateTime, formatMinutes } from "../../utils/time";

export default function AttendancePage() {
  const [records, setRecords] = useState<AttendanceItem[]>([]);
  const [users, setUsers] = useState<UserItem[]>([]);
  const [loading, setLoading] = useState(true);

  const [staffUserId, setStaffUserId] = useState("");
  const [status, setStatus] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  async function loadData() {
    setLoading(true);

    try {
      const [attendanceData, usersData] = await Promise.all([
        listAttendanceApi({
          staff_user_id: staffUserId || undefined,
          status: status || undefined,
          start_date: startDate || undefined,
          end_date: endDate || undefined,
        }),
        listUsersApi(),
      ]);

      setRecords(attendanceData);
      setUsers(usersData);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  const totalMinutes = records.reduce(
    (sum, item) => sum + (item.total_minutes || 0),
    0
  );

  return (
    <div>
      <h1 className="text-3xl font-bold text-scanx-dark">Attendance</h1>
      <p className="mt-1 text-sm text-scanx-muted">
        View and filter employee hours
      </p>

      <section className="mt-8 rounded-xl bg-white p-6 shadow">
        <div className="grid gap-4 md:grid-cols-5">
          <div>
            <label className="mb-2 block text-sm font-medium">Staff</label>
            <select
              value={staffUserId}
              onChange={(event) => setStaffUserId(event.target.value)}
              className="w-full rounded-md border border-scanx-border px-3 py-3 text-sm"
            >
              <option value="">All Staff</option>
              {users.map((user) => (
                <option key={user.id} value={user.id}>
                  {user.full_name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">Status</label>
            <select
              value={status}
              onChange={(event) => setStatus(event.target.value)}
              className="w-full rounded-md border border-scanx-border px-3 py-3 text-sm"
            >
              <option value="">All</option>
              <option value="open">Open</option>
              <option value="closed">Closed</option>
              <option value="incomplete">Incomplete</option>
              <option value="admin_adjusted">Admin Adjusted</option>
              <option value="voided">Voided</option>
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">Start Date</label>
            <input
              type="date"
              value={startDate}
              onChange={(event) => setStartDate(event.target.value)}
              className="w-full rounded-md border border-scanx-border px-3 py-3 text-sm"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">End Date</label>
            <input
              type="date"
              value={endDate}
              onChange={(event) => setEndDate(event.target.value)}
              className="w-full rounded-md border border-scanx-border px-3 py-3 text-sm"
            />
          </div>

          <div className="flex items-end">
            <Button onClick={loadData}>Apply Filters</Button>
          </div>
        </div>
      </section>

      <section className="mt-8 rounded-xl bg-white p-6 shadow">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-scanx-dark">
            Attendance Records
          </h2>

          <div className="rounded-md bg-scanx-cream px-4 py-2 text-sm font-semibold">
            Total: {formatMinutes(totalMinutes)}
          </div>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-scanx-cream text-left">
                <th className="table-cell">Staff</th>
                <th className="table-cell">Username</th>
                <th className="table-cell">Check In</th>
                <th className="table-cell">Check Out</th>
                <th className="table-cell">Total</th>
                <th className="table-cell">Status</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td className="table-cell" colSpan={6}>
                    Loading attendance...
                  </td>
                </tr>
              ) : records.length === 0 ? (
                <tr>
                  <td className="table-cell text-scanx-muted" colSpan={6}>
                    No attendance records found.
                  </td>
                </tr>
              ) : (
                records.map((record) => (
                  <tr key={record.id}>
                    <td className="table-cell">{record.staff_name}</td>
                    <td className="table-cell">{record.username}</td>
                    <td className="table-cell">
                      {formatDateTime(record.check_in_at_utc, record.display_timezone)}
                    </td>
                    <td className="table-cell">
                      {formatDateTime(record.check_out_at_utc, record.display_timezone)}
                    </td>
                    <td className="table-cell">
                      {formatMinutes(record.total_minutes)}
                    </td>
                    <td className="table-cell">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          record.status === "open"
                            ? "bg-green-100 text-green-700"
                            : "bg-gray-100 text-gray-700"
                        }`}
                      >
                        {record.status}
                      </span>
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