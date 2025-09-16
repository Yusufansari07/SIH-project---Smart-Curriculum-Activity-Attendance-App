
import React, { useState, useCallback } from 'react';
import type { Class, Student } from '../../types';
import { AttendanceStatus } from '../../types';
import Card from '../../components/common/Card';

interface AttendanceTakerProps {
  classInfo: Class;
  students: Student[];
}

const AttendanceTaker: React.FC<AttendanceTakerProps> = ({ classInfo, students }) => {
  const [attendance, setAttendance] = useState<Record<string, AttendanceStatus>>(() => {
    const initialState: Record<string, AttendanceStatus> = {};
    students.forEach(s => {
      initialState[s.id] = AttendanceStatus.Unmarked;
    });
    return initialState;
  });

  const handleStatusChange = useCallback((studentId: string, status: AttendanceStatus) => {
    setAttendance(prev => ({ ...prev, [studentId]: status }));
  }, []);

  const getStatusColor = (status: AttendanceStatus) => {
    switch (status) {
      case AttendanceStatus.Present: return 'bg-green-100 text-green-800';
      case AttendanceStatus.Absent: return 'bg-red-100 text-red-800';
      case AttendanceStatus.Late: return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-slate-100 text-slate-800';
    }
  };

  const presentCount = Object.values(attendance).filter(s => s === AttendanceStatus.Present).length;
  const totalStudents = students.length;

  return (
    <Card>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h3 className="text-xl font-bold">Real-time Attendance: {classInfo.name}</h3>
          <p className="text-slate-600">Today's Date: {new Date().toLocaleDateString()}</p>
        </div>
        <div className="text-right">
            <p className="font-bold text-2xl text-blue-600">{presentCount} / {totalStudents}</p>
            <p className="text-sm text-slate-500">Students Present</p>
        </div>
      </div>
      
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white">
          <thead className="bg-slate-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Student</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Status</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {students.map(student => (
              <tr key={student.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <img className="h-10 w-10 rounded-full" src={student.avatarUrl} alt={student.name} />
                    <div className="ml-4">
                      <div className="text-sm font-medium text-slate-900">{student.name}</div>
                      <div className="text-sm text-slate-500">ID: {student.id}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusColor(attendance[student.id])}`}>
                    {attendance[student.id]}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <div className="flex gap-2">
                    <button onClick={() => handleStatusChange(student.id, AttendanceStatus.Present)} className="text-green-600 hover:text-green-900 hover:underline">Present</button>
                    <button onClick={() => handleStatusChange(student.id, AttendanceStatus.Absent)} className="text-red-600 hover:text-red-900 hover:underline">Absent</button>
                    <button onClick={() => handleStatusChange(student.id, AttendanceStatus.Late)} className="text-yellow-600 hover:text-yellow-900 hover:underline">Late</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
};

export default AttendanceTaker;