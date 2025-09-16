
import React from 'react';
import type { Student } from '../../types';
import Header from '../../components/common/Header';
import DailyRoutine from './DailyRoutine';
import ActivitySuggestions from './ActivitySuggestions';
import AttendanceModule from './AttendanceModule';
import MyProgress from './MyProgress';

interface StudentDashboardProps {
  student: Student;
  onLogout: () => void;
}

const StudentDashboard: React.FC<StudentDashboardProps> = ({ student, onLogout }) => {
  return (
    <div className="min-h-screen bg-slate-100">
      <Header user={student} onLogout={onLogout} title="My Dashboard" />
      <main className="p-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <h2 className="text-3xl font-bold text-slate-800">Hello, {student.name.split(' ')[0]}!</h2>
          <DailyRoutine schedule={student.schedule} />
          <ActivitySuggestions student={student} />
        </div>
        <div className="space-y-8">
          <AttendanceModule />
          <MyProgress attendance={student.attendance} />
        </div>
      </main>
    </div>
  );
};

export default StudentDashboard;