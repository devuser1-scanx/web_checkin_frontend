import { apiClient } from "./apiClient";
import { getBrowserTimeZone } from "../utils/time";

export type AttendanceStatus = {
  is_checked_in: boolean;
  active_session_id: number | null;
  check_in_at_utc: string | null;
  display_timezone: string;
};

export type AttendanceSession = {
  id: number;
  user_id: number;
  check_in_at_utc: string;
  check_out_at_utc: string | null;
  display_timezone: string;
  total_minutes: number | null;
  status: string;
};

export async function getStaffStatusApi() {
  const response = await apiClient.get<AttendanceStatus>("/staff/status");
  return response.data;
}

export async function checkInApi() {
  const response = await apiClient.post<AttendanceSession>("/staff/check-in", {
    timezone: getBrowserTimeZone(),
  });
  return response.data;
}

export async function checkOutApi() {
  const response = await apiClient.post<AttendanceSession>("/staff/check-out", {
    timezone: getBrowserTimeZone(),
  });
  return response.data;
}