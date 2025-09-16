
import type { Student, Teacher, Admin, Class, ScheduleItem } from './types';
import { AttendanceStatus } from './types';

export const CLASSES: Class[] = [
  { id: 'C101', name: 'Physics - Section A', grade: 11, students: ['S001', 'S002', 'S003'] },
  { id: 'C102', name: 'Mathematics - Section B', grade: 12, students: ['S004', 'S005'] },
  { id: 'C103', name: 'Chemistry - Section A', grade: 11, students: ['S001', 'S002', 'S003'] },
];

const studentSchedule: ScheduleItem[] = [
  { time: '09:00 - 10:00', subject: 'Physics', type: 'class', teacher: 'Dr. Evelyn Reed' },
  { time: '10:00 - 11:00', subject: 'Mathematics', type: 'class', teacher: 'Mr. David Chen' },
  { time: '11:00 - 11:15', subject: 'Break', type: 'break' },
  { time: '11:15 - 12:15', subject: 'Free Period', type: 'free' },
  { time: '12:15 - 13:15', subject: 'Lunch', type: 'break' },
  { time: '13:15 - 14:15', subject: 'Chemistry', type: 'class', teacher: 'Mrs. Anya Sharma' },
  { time: '14:15 - 15:15', subject: 'Free Period', type: 'free' },
];

export const STUDENTS: Student[] = [
  {
    id: 'S001',
    name: 'Alex Johnson',
    role: 'student',
    avatarUrl: 'https://picsum.photos/seed/alex/100/100',
    grade: 11,
    interests: ['Coding', 'Robotics', 'Space Exploration'],
    strengths: ['Problem Solving', 'Mathematics'],
    careerGoals: ['Software Engineer at a space-tech company'],
    schedule: studentSchedule,
    attendance: [{ date: '2024-07-28', status: AttendanceStatus.Present }, { date: '2024-07-27', status: AttendanceStatus.Present }]
  },
  {
    id: 'S002',
    name: 'Brenda Smith',
    role: 'student',
    avatarUrl: 'https://picsum.photos/seed/brenda/100/100',
    grade: 11,
    interests: ['Creative Writing', 'Graphic Design', 'History'],
    strengths: ['Communication', 'Art'],
    careerGoals: ['Novelist or a UI/UX Designer'],
    schedule: studentSchedule,
    attendance: [{ date: '2024-07-28', status: AttendanceStatus.Present }, { date: '2024-07-27', status: AttendanceStatus.Absent }]
  },
  {
    id: 'S003',
    name: 'Charlie Brown',
    role: 'student',
    avatarUrl: 'https://picsum.photos/seed/charlie/100/100',
    grade: 11,
    interests: ['Biology', 'Environmental Science'],
    strengths: ['Research', 'Lab work'],
    careerGoals: ['Marine Biologist'],
    schedule: studentSchedule,
    attendance: [{ date: '2024-07-28', status: AttendanceStatus.Late }, { date: '2024-07-27', status: AttendanceStatus.Present }]
  },
   {
    id: 'S004',
    name: 'Diana Prince',
    role: 'student',
    avatarUrl: 'https://picsum.photos/seed/diana/100/100',
    grade: 12,
    interests: ['Debate', 'Political Science', 'Economics'],
    strengths: ['Public Speaking', 'Analytical Thinking'],
    careerGoals: ['International Diplomat'],
    schedule: studentSchedule,
    attendance: [{ date: '2024-07-28', status: AttendanceStatus.Present }, { date: '2024-07-27', status: AttendanceStatus.Present }]
  },
   {
    id: 'S005',
    name: 'Ethan Hunt',
    role: 'student',
    avatarUrl: 'https://picsum.photos/seed/ethan/100/100',
    grade: 12,
    interests: ['Athletics', 'Kinesiology', 'Nutrition'],
    strengths: ['Team Leadership', 'Physical Fitness'],
    careerGoals: ['Sports Scientist'],
    schedule: studentSchedule,
    attendance: [{ date: '2024-07-28', status: AttendanceStatus.Absent }, { date: '2024-07-27', status: AttendanceStatus.Present }]
  }
];

export const TEACHERS: Teacher[] = [
  {
    id: 'T01',
    name: 'Dr. Evelyn Reed',
    role: 'teacher',
    avatarUrl: 'https://picsum.photos/seed/evelyn/100/100',
    subject: 'Physics',
    classes: [CLASSES[0]],
  },
  {
    id: 'T02',
    name: 'Mr. David Chen',
    role: 'teacher',
    avatarUrl: 'https://picsum.photos/seed/david/100/100',
    subject: 'Mathematics',
    classes: [CLASSES[1]],
  },
   {
    id: 'T03',
    name: 'Mrs. Anya Sharma',
    role: 'teacher',
    avatarUrl: 'https://picsum.photos/seed/anya/100/100',
    subject: 'Chemistry',
    classes: [CLASSES[2]],
  }
];

export const ADMINS: Admin[] = [
  {
    id: 'A01',
    name: 'Principal Skinner',
    role: 'admin',
    avatarUrl: 'https://picsum.photos/seed/skinner/100/100',
  }
];
