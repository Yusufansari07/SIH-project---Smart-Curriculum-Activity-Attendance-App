
import React from 'react';
import Card from '../../components/common/Card';
import type { Student } from '../../types';
import { AttendanceStatus } from '../../types';

interface MyProgressProps {
  attendance: Student['attendance'];
}

const MyProgress: React.FC<MyProgressProps> = ({ attendance }) => {
  const presentDays = attendance.filter(a => a.status === AttendanceStatus.Present).length;
  const totalDays = attendance.length;
  const attendancePercentage = totalDays > 0 ? ((presentDays / totalDays) * 100).toFixed(1) : 'N/A';

  return (
    <Card>
      <h3 className="text-xl font-bold mb-4">My Progress</h3>
      <div className="space-y-4">
        <div>
          <div className="flex justify-between items-center mb-1">
            <span className="text-base font-medium text-blue-700">Attendance</span>
            <span className="text-sm font-medium text-blue-700">{attendancePercentage}%</span>
          </div>
          <div className="w-full bg-slate-200 rounded-full h-2.5">
            <div className="bg-blue-600 h-2.5 rounded-full" style={{ width: `${attendancePercentage}%` }}></div>
          </div>
        </div>
        <div className="text-center bg-slate-100 p-4 rounded-lg">
            <p className="text-slate-600">You've completed</p>
            <p className="text-3xl font-bold text-blue-600 my-1">8</p>
            <p className="text-slate-600">suggested activities this month.</p>
        </div>
      </div>
    </Card>
  );
};

export default MyProgress;