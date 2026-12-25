import { apiClient } from "./apiClient";

export type CreateUserPayload = {
  full_name: string;
  username: string;
  password: string;
  role_name: "admin" | "staff";
  email?: string;
  phone?: string;
  employee_code?: string;
  job_title?: string;
  department?: string;
};

export type UserItem = {
  id: number;
  full_name: string;
  username: string;
  email: string | null;
  phone: string | null;
  role: "admin" | "staff";
  status: string;
  is_active: boolean;
  created_at?: string;
};

export type AttendanceItem = {
  id: number;
  user_id: number;
  staff_name: string;
  username: string;
  check_in_at_utc: string;
  check_out_at_utc: string | null;
  display_timezone: string;
  total_minutes: number | null;
  total_hours: number | null;
  status: string;
};

export type CurrentlyCheckedInItem = {
  session_id: number;
  user_id: number;
  staff_name: string;
  username: string;
  check_in_at_utc: string;
  display_timezone: string;
};

export type AttendanceSummary = {
  total_sessions: number;
  currently_checked_in: number;
  closed_sessions: number;
};

export async function createUserApi(payload: CreateUserPayload) {
  const cleanedPayload = {
    ...payload,
    email: payload.email || undefined,
    phone: payload.phone || undefined,
    employee_code: payload.employee_code || undefined,
    job_title: payload.job_title || undefined,
    department: payload.department || undefined,
  };

  const response = await apiClient.post<UserItem>(
    "/admin/users",
    cleanedPayload
  );

  return response.data;
}

export async function listUsersApi() {
  const response = await apiClient.get<UserItem[]>("/admin/users");
  return response.data;
}

export async function changeUserRoleApi(
  userId: number,
  role_name: "admin" | "staff"
) {
  const response = await apiClient.patch(`/admin/users/${userId}/role`, {
    role_name,
  });
  return response.data;
}

export async function changeUserNameApi(userId: number, full_name: string) {
  const response = await apiClient.patch(`/admin/users/${userId}/name`, {
    full_name,
  });
  return response.data;
}

export async function changeUserStatusApi(userId: number, status: string) {
  const response = await apiClient.patch(`/admin/users/${userId}/status`, {
    status,
  });
  return response.data;
}

export async function resetUserPasswordApi(
  userId: number,
  new_password: string
) {
  const response = await apiClient.patch(`/admin/users/${userId}/password`, {
    new_password,
  });
  return response.data;
}

export async function listAttendanceApi(params?: {
  staff_user_id?: string;
  status?: string;
  start_date?: string;
  end_date?: string;
}) {
  const response = await apiClient.get<AttendanceItem[]>("/admin/attendance", {
    params,
  });
  return response.data;
}

export async function currentlyCheckedInApi() {
  const response = await apiClient.get<CurrentlyCheckedInItem[]>(
    "/admin/attendance/currently-checked-in"
  );
  return response.data;
}

export async function attendanceSummaryApi() {
  const response = await apiClient.get<AttendanceSummary>(
    "/admin/attendance/summary"
  );
  return response.data;
}

export async function removeUserApi(userId: number) {
  const response = await apiClient.delete(`/admin/users/${userId}`);
  return response.data;
}