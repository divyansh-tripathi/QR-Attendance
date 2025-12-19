
import { User, QRSession, AttendanceRecord } from '../types';

const KEYS = {
  USER: 'qr_attendance_user',
  SESSIONS: 'qr_attendance_sessions',
  ATTENDANCE: 'qr_attendance_records'
};

export const saveUser = (user: User | null) => {
  if (user) {
    localStorage.setItem(KEYS.USER, JSON.stringify(user));
  } else {
    localStorage.removeItem(KEYS.USER);
  }
};

export const getUser = (): User | null => {
  const data = localStorage.getItem(KEYS.USER);
  return data ? JSON.parse(data) : null;
};

export const saveSession = (session: QRSession) => {
  const sessions = getSessions();
  sessions.push(session);
  localStorage.setItem(KEYS.SESSIONS, JSON.stringify(sessions));
};

export const getSessions = (): QRSession[] => {
  const data = localStorage.getItem(KEYS.SESSIONS);
  return data ? JSON.parse(data) : [];
};

export const saveAttendance = (record: AttendanceRecord) => {
  const records = getAttendanceRecords();
  records.push(record);
  localStorage.setItem(KEYS.ATTENDANCE, JSON.stringify(records));
};

export const getAttendanceRecords = (): AttendanceRecord[] => {
  const data = localStorage.getItem(KEYS.ATTENDANCE);
  return data ? JSON.parse(data) : [];
};

export const clearAllData = () => {
  localStorage.clear();
  window.location.reload();
};
