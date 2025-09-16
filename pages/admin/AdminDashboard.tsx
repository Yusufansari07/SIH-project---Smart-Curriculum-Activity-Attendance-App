import React, { useState, useContext } from 'react';
import type { Admin, Student } from '../../types';
import Header from '../../components/common/Header';
import Card from '../../components/common/Card';
import AttendanceChart from '../../components/charts/AttendanceChart';
import EngagementPieChart from '../../components/charts/EngagementPieChart';
import { UsersIcon, CheckCircleIcon, LightbulbIcon } from '../../components/common/Icons';
import { DataContext } from '../../context/DataContext';
import StudentList from './StudentList';
import StudentProfileModal from './StudentProfileModal';

interface AdminDashboardProps {
  admin: Admin;
  onLogout: () => void;
}

const attendanceChartData = [
  { name: 'Grade 9', Present: 220, Absent: 15, Late: 10 },
  { name: 'Grade 10', Present: 200, Absent: 20, Late: 5 },
  { name: 'Grade 11', Present: 180, Absent: 10, Late: 12 },
  { name: 'Grade 12', Present: 170, Absent: 5, Late: 8 },
];

const engagementPieData = [
    { name: 'Completed', value: 420 },
    { name: 'In Progress', value: 150 },
    { name: 'Not Started', value: 80 },
];

const AdminDashboard: React.FC<AdminDashboardProps> = ({ admin, onLogout }) => {
  const { students } = useContext(DataContext);
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);

  const handleSelectStudent = (student: Student) => {
    setSelectedStudent(student);
  };

  const handleCloseModal = () => {
    setSelectedStudent(null);
  };

  return (
    <div className="min-h-screen bg-slate-100">
      <Header user={admin} onLogout={onLogout} title="Administrator Dashboard" />
      <main className="p-8">
        <div className="max-w-7xl mx-auto space-y-8">
            <h2 className="text-3xl font-bold text-slate-800">School-Wide Overview</h2>
            
            {/* Stat Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="flex items-center gap-4">
                    <div className="bg-blue-100 p-3 rounded-full"><UsersIcon className="w-8 h-8 text-blue-600" /></div>
                    <div>
                        <p className="text-slate-500">Total Students</p>
                        <p className="text-3xl font-bold text-slate-900">854</p>
                    </div>
                </Card>
                <Card className="flex items-center gap-4">
                    <div className="bg-green-100 p-3 rounded-full"><CheckCircleIcon className="w-8 h-8 text-green-600" /></div>
                    <div>
                        <p className="text-slate-500">Today's Attendance</p>
                        <p className="text-3xl font-bold text-slate-900">95.4%</p>
                    </div>
                </Card>
                <Card className="flex items-center gap-4">
                    <div className="bg-amber-100 p-3 rounded-full"><LightbulbIcon className="w-8 h-8 text-amber-600" /></div>
                    <div>
                        <p className="text-slate-500">Activities Completed</p>
                        <p className="text-3xl font-bold text-slate-900">1,203</p>
                    </div>
                </Card>
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
                <Card className="lg:col-span-3">
                    <h3 className="text-xl font-bold mb-4">Attendance by Grade</h3>
                    <AttendanceChart data={attendanceChartData} />
                </Card>
                <Card className="lg:col-span-2">
                    <h3 className="text-xl font-bold mb-4">Student Engagement</h3>
                    <EngagementPieChart data={engagementPieData} />
                </Card>
            </div>
            
            {/* Student List */}
            <StudentList students={students} onSelectStudent={handleSelectStudent} />
        </div>
      </main>

      {selectedStudent && (
        <StudentProfileModal student={selectedStudent} onClose={handleCloseModal} />
      )}
    </div>
  );
};

export default AdminDashboard;