
import React, { useState, useMemo, useContext } from 'react';
import type { Teacher, Student } from '../../types';
import Header from '../../components/common/Header';
import Card from '../../components/common/Card';
import AttendanceTaker from './AttendanceTaker';
import { DataContext } from '../../context/DataContext';
import AddStudentModal from './AddStudentModal';

interface TeacherDashboardProps {
  teacher: Teacher;
  onLogout: () => void;
}

const TeacherDashboard: React.FC<TeacherDashboardProps> = ({ teacher, onLogout }) => {
  const [selectedClassId, setSelectedClassId] = useState<string>(teacher.classes[0]?.id || '');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { students, addStudentToClass } = useContext(DataContext);
  
  const selectedClass = useMemo(() => {
    return teacher.classes.find(c => c.id === selectedClassId);
  }, [selectedClassId, teacher.classes]);
  
  const classStudents = useMemo(() => {
    if (!selectedClass) return [];
    return students.filter(s => selectedClass.students.includes(s.id));
  }, [selectedClass, students]);

  const handleSaveStudent = (studentData: Omit<Student, 'id' | 'role' | 'avatarUrl' | 'schedule' | 'attendance'>) => {
    if (selectedClassId) {
      addStudentToClass(studentData, selectedClassId);
      setIsModalOpen(false);
    } else {
      alert("Please select a class first.");
    }
  };

  return (
    <div className="min-h-screen bg-slate-100">
      <Header user={teacher} onLogout={onLogout} title="Teacher Dashboard" />
      <main className="p-8">
        <div className="max-w-7xl mx-auto">
          <Card className="mb-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <label htmlFor="class-select" className="font-semibold text-slate-700">Select Class:</label>
                <select
                  id="class-select"
                  value={selectedClassId}
                  onChange={(e) => setSelectedClassId(e.target.value)}
                  className="block pl-3 pr-10 py-2.5 text-base border-slate-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-lg bg-white text-slate-900 shadow-sm"
                >
                  {teacher.classes.map(c => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </div>
              <button
                onClick={() => setIsModalOpen(true)}
                className="bg-blue-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors disabled:bg-blue-300"
                disabled={!selectedClassId}
              >
                + Add Student
              </button>
            </div>
          </Card>
          
          {selectedClass && (
            <AttendanceTaker classInfo={selectedClass} students={classStudents} />
          )}
          {!selectedClass && (
            <Card>
              <p className="text-center text-slate-500">Please select a class to view its roster.</p>
            </Card>
          )}
        </div>
      </main>
      <AddStudentModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveStudent}
      />
    </div>
  );
};

export default TeacherDashboard;