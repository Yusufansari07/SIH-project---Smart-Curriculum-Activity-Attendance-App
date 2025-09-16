import React from 'react';
import type { Student, Activity } from '../../types';
import Card from '../../components/common/Card';
import MyProgress from '../student/MyProgress';
import { getActivityIcon } from '../../components/common/Icons';

const mockActivities: Activity[] = [
    { title: "Research University Programs", description: "Look into 3 university programs that align with your career goals.", category: "Career Prep", icon: "Briefcase" },
    { title: "Code a Simple Algorithm", description: "Practice a common sorting algorithm in your preferred language.", category: "Skill Building", icon: "Code" },
    { title: "Outline a Creative Story", description: "Write a short story outline based on one of your interests.", category: "Creative", icon: "Palette" },
];

interface StudentProfileModalProps {
  student: Student;
  onClose: () => void;
}

const XIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <line x1="18" y1="6" x2="6" y2="18"></line>
        <line x1="6" y1="6" x2="18" y2="18"></line>
    </svg>
);

const StudentProfileModal: React.FC<StudentProfileModalProps> = ({ student, onClose }) => {
  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center p-4"
      onClick={onClose}
      aria-modal="true"
      role="dialog"
    >
      <div 
        className="relative bg-slate-100 rounded-2xl shadow-xl w-full max-w-4xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button 
          onClick={onClose} 
          className="absolute top-4 right-4 text-slate-500 hover:text-slate-800 transition-colors z-10"
          aria-label="Close profile"
        >
          <XIcon className="w-6 h-6" />
        </button>
        
        <div className="p-8">
          {/* Header */}
          <div className="flex flex-col sm:flex-row items-center gap-6 mb-8">
            <img src={student.avatarUrl} alt={student.name} className="w-24 h-24 rounded-full border-4 border-white shadow-md" />
            <div className="text-center sm:text-left">
              <h2 className="text-3xl font-bold text-slate-900">{student.name}</h2>
              <p className="text-lg text-slate-600">Grade {student.grade}</p>
            </div>
          </div>

          {/* Body Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            
            {/* Left Column: Profile & Progress */}
            <div className="space-y-6">
              <Card>
                <h3 className="text-xl font-bold mb-4 text-slate-900">Profile Details</h3>
                <div className="space-y-3 text-sm">
                  <div>
                    <h4 className="font-semibold text-slate-500">Interests</h4>
                    <p className="text-slate-700">{student.interests.join(', ')}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-500">Strengths</h4>
                    <p className="text-slate-700">{student.strengths.join(', ')}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-500">Career Goals</h4>
                    <p className="text-slate-700">{student.careerGoals.join(', ')}</p>
                  </div>
                </div>
              </Card>

              <MyProgress attendance={student.attendance} />
            </div>

            {/* Right Column: Activities */}
            <div className="space-y-6">
               <Card>
                <h3 className="text-xl font-bold mb-4 text-slate-900">Suggested Activities</h3>
                <p className="text-slate-600 mb-6 text-sm">Example activities based on student's profile.</p>
                <div className="space-y-3">
                  {mockActivities.map((activity, index) => {
                     const Icon = getActivityIcon(activity.icon);
                     return (
                      <div key={index} className="bg-slate-50 p-3 rounded-lg border border-slate-200">
                        <div className="flex items-start gap-3">
                          <div className="bg-blue-100 p-2 rounded-full">
                            <Icon className="w-5 h-5 text-blue-600" />
                          </div>
                          <div>
                            <h4 className="font-bold text-sm text-slate-800">{activity.title}</h4>
                            <p className="text-xs text-slate-600 mt-1">{activity.description}</p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentProfileModal;