
import React, { useState, useMemo } from 'react';
import type { User, UserRole, Student, Teacher, Admin } from './types';
import { STUDENTS, TEACHERS, ADMINS } from './constants';
import LoginScreen from './pages/LoginScreen';
import StudentDashboard from './pages/student/StudentDashboard';
import TeacherDashboard from './pages/teacher/TeacherDashboard';
import AdminDashboard from './pages/admin/AdminDashboard';
import { DataContext } from './context/DataContext';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [studentsData, setStudentsData] = useState<Student[]>(STUDENTS);
  const [teachersData, setTeachersData] = useState<Teacher[]>(TEACHERS);

  const addStudentToClass = (studentData: Omit<Student, 'id' | 'role' | 'avatarUrl' | 'schedule' | 'attendance'>, classId: string) => {
    const newStudentId = `S${String(studentsData.length + 1).padStart(3, '0')}`;
    const newStudent: Student = {
        ...studentData,
        id: newStudentId,
        role: 'student',
        avatarUrl: `https://picsum.photos/seed/${newStudentId.toLowerCase()}/100/100`,
        schedule: [], // New students get an empty schedule initially
        attendance: [],
    };

    // Add to global student list
    setStudentsData(prev => [...prev, newStudent]);

    // Add student ID to the specific class within the teachers data
    const newTeachersData = teachersData.map(teacher => {
        const classToUpdate = teacher.classes.find(c => c.id === classId);
        if (classToUpdate) {
            return {
                ...teacher,
                classes: teacher.classes.map(c => 
                    c.id === classId 
                        ? { ...c, students: [...c.students, newStudentId] } 
                        : c
                ),
            };
        }
        return teacher;
    });

    setTeachersData(newTeachersData);

    // If the currently logged-in user is a teacher, update their user object
    if (currentUser?.role === 'teacher') {
        const updatedTeacher = newTeachersData.find(t => t.id === currentUser.id);
        if (updatedTeacher) {
            setCurrentUser(updatedTeacher);
        }
    }
  };


  const handleLogin = (userId: string, role: UserRole) => {
    let user: User | undefined;
    if (role === 'student') {
      user = studentsData.find(s => s.id === userId);
    } else if (role === 'teacher') {
      user = teachersData.find(t => t.id === userId);
    } else if (role === 'admin') {
      user = ADMINS.find(a => a.id === userId);
    }
    if (user) {
      setCurrentUser(user);
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
  };

  const dataContextValue = useMemo(() => ({
    students: studentsData,
    teachers: teachersData,
    admins: ADMINS,
    addStudentToClass,
  }), [studentsData, teachersData]);


  const renderDashboard = () => {
    if (!currentUser) return null;
    switch (currentUser.role) {
      case 'student':
        return <StudentDashboard student={currentUser as Student} onLogout={handleLogout} />;
      case 'teacher':
        return <TeacherDashboard teacher={currentUser as Teacher} onLogout={handleLogout} />;
      case 'admin':
        return <AdminDashboard admin={currentUser as Admin} onLogout={handleLogout} />;
      default:
        return null;
    }
  };

  return (
    <DataContext.Provider value={dataContextValue}>
      <div className="min-h-screen bg-slate-100 text-slate-800">
        {currentUser ? (
          renderDashboard()
        ) : (
          <LoginScreen onLogin={handleLogin} />
        )}
      </div>
    </DataContext.Provider>
  );
};

export default App;