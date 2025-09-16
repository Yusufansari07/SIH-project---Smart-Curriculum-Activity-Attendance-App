
export type UserRole = 'student' | 'teacher' | 'admin';

export interface User {
  id: string;
  name: string;
  role: UserRole;
  avatarUrl: string;
}

export interface Student extends User {
  role: 'student';
  grade: number;
  interests: string[];
  strengths: string[];
  careerGoals: string[];
  schedule: ScheduleItem[];
  attendance: { date: string, status: AttendanceStatus }[];
}

export interface Teacher extends User {
  role: 'teacher';
  subject: string;
  classes: Class[];
}

export interface Admin extends User {
  role: 'admin';
}

export interface Class {
  id: string;
  name: string;
  grade: number;
  students: string[]; // array of student IDs
}

export interface ScheduleItem {
  time: string;
  subject: string;
  type: 'class' | 'free' | 'break';
  teacher?: string;
}

export enum AttendanceStatus {
  Present = 'Present',
  Absent = 'Absent',
  Late = 'Late',
  Unmarked = 'Unmarked'
}

export interface Activity {
  title: string;
  description: string;
  category: 'Skill Building' | 'Goal Setting' | 'Career Prep' | 'Assignments' | 'Creative';
  icon: string;
}
