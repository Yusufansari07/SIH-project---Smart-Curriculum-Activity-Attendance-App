import { createContext } from 'react';
import type { Student, Teacher, Admin } from '../types';

interface IDataContext {
  students: Student[];
  teachers: Teacher[];
  admins: Admin[];
  addStudentToClass: (studentData: Omit<Student, 'id' | 'role' | 'avatarUrl' | 'schedule' | 'attendance'>, classId: string) => void;
}

export const DataContext = createContext<IDataContext>({
  students: [],
  teachers: [],
  admins: [],
  addStudentToClass: () => {},
});