
export enum UserRole {
  TEACHER = 'TEACHER',
  STUDENT = 'STUDENT'
}

export interface User {
  name: string;
  role: UserRole;
}

export interface QRSession {
  id: string;
  className: string;
  subject: string;
  date: string;
  expiryTimestamp: number;
  teacherName: string;
}

export interface AttendanceRecord {
  sessionId: string;
  studentName: string;
  timestamp: string;
}

export interface QRData {
  sessionId: string;
  expiry: number;
  subject: string;
}
