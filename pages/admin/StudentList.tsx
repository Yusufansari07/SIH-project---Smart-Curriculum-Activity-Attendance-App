import React, { useState, useMemo } from 'react';
import type { Student } from '../../types';
import Card from '../../components/common/Card';
import { AttendanceStatus } from '../../types';

interface StudentListProps {
  students: Student[];
  onSelectStudent: (student: Student) => void;
}

const getLatestAttendance = (student: Student) => {
    if (student.attendance.length === 0) return { status: AttendanceStatus.Unmarked, date: ''};
    // Assuming attendance is sorted with most recent first
    const latest = student.attendance[0];
    return latest;
}

const getStatusColor = (status: AttendanceStatus) => {
    switch (status) {
      case AttendanceStatus.Present: return 'bg-green-100 text-green-800';
      case AttendanceStatus.Absent: return 'bg-red-100 text-red-800';
      case AttendanceStatus.Late: return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-slate-100 text-slate-800';
    }
};

const StudentList: React.FC<StudentListProps> = ({ students, onSelectStudent }) => {
    const [searchTerm, setSearchTerm] = useState('');

    const filteredStudents = useMemo(() => {
        if (!searchTerm) return students;
        return students.filter(student => 
            student.name.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }, [students, searchTerm]);

  return (
    <Card>
      <h3 className="text-xl font-bold mb-4">All Students</h3>
      <div className="mb-4">
        <input
            type="text"
            placeholder="Search by name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full max-w-sm px-4 py-2 border border-slate-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
        />
      </div>
       <div className="overflow-x-auto">
        <table className="min-w-full bg-white">
          <thead className="bg-slate-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Name</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Grade</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Latest Attendance</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {filteredStudents.map(student => {
              const latestAttendance = getLatestAttendance(student);
              return (
                 <tr 
                    key={student.id} 
                    className="hover:bg-slate-50 transition-colors cursor-pointer"
                    onClick={() => onSelectStudent(student)}
                    aria-label={`View profile for ${student.name}`}
                 >
                    <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                            <img className="h-10 w-10 rounded-full" src={student.avatarUrl} alt={student.name} />
                            <div className="ml-4">
                                <div className="text-sm font-medium text-slate-900">{student.name}</div>
                                <div className="text-sm text-slate-500">ID: {student.id}</div>
                            </div>
                        </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{student.grade}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusColor(latestAttendance.status)}`}>
                            {latestAttendance.status}
                        </span>
                    </td>
                 </tr>
              );
            })}
          </tbody>
        </table>
       </div>
    </Card>
  );
};

export default StudentList;