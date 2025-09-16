import React, { useState } from 'react';
import type { Student } from '../../types';

interface AddStudentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (studentData: Omit<Student, 'id' | 'role' | 'avatarUrl' | 'schedule' | 'attendance'>) => void;
}

const XIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <line x1="18" y1="6" x2="6" y2="18"></line>
        <line x1="6" y1="6" x2="18" y2="18"></line>
    </svg>
);

const AddStudentModal: React.FC<AddStudentModalProps> = ({ isOpen, onClose, onSave }) => {
  const [name, setName] = useState('');
  const [grade, setGrade] = useState('');
  const [interests, setInterests] = useState('');
  const [strengths, setStrengths] = useState('');
  const [careerGoals, setCareerGoals] = useState('');

  if (!isOpen) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !grade) {
        alert("Student Name and Grade are required.");
        return;
    }
    
    const studentData = {
        name,
        grade: parseInt(grade, 10),
        interests: interests.split(',').map(s => s.trim()).filter(Boolean),
        strengths: strengths.split(',').map(s => s.trim()).filter(Boolean),
        careerGoals: careerGoals.split(',').map(s => s.trim()).filter(Boolean),
    };
    onSave(studentData);
    // Reset form
    setName('');
    setGrade('');
    setInterests('');
    setStrengths('');
    setCareerGoals('');
  };

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center p-4"
      onClick={onClose}
      aria-modal="true"
      role="dialog"
    >
      <div 
        className="relative bg-slate-100 rounded-2xl shadow-xl w-full max-w-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-8">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">Add New Student</h2>
            <button 
              onClick={onClose} 
              className="absolute top-4 right-4 text-slate-500 hover:text-slate-800 transition-colors"
              aria-label="Close"
            >
              <XIcon className="w-6 h-6" />
            </button>

            <form onSubmit={handleSave} className="space-y-4">
                <div>
                    <label htmlFor="student-name" className="block text-sm font-medium text-slate-700">Full Name</label>
                    <input type="text" id="student-name" value={name} onChange={e => setName(e.target.value)} required className="mt-1 block w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500" />
                </div>
                 <div>
                    <label htmlFor="student-grade" className="block text-sm font-medium text-slate-700">Grade</label>
                    <input type="number" id="student-grade" value={grade} onChange={e => setGrade(e.target.value)} required className="mt-1 block w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500" />
                </div>
                <div>
                    <label htmlFor="student-interests" className="block text-sm font-medium text-slate-700">Interests (comma-separated)</label>
                    <textarea id="student-interests" value={interests} onChange={e => setInterests(e.target.value)} rows={2} className="mt-1 block w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"></textarea>
                </div>
                 <div>
                    <label htmlFor="student-strengths" className="block text-sm font-medium text-slate-700">Strengths (comma-separated)</label>
                    <textarea id="student-strengths" value={strengths} onChange={e => setStrengths(e.target.value)} rows={2} className="mt-1 block w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"></textarea>
                </div>
                <div>
                    <label htmlFor="student-goals" className="block text-sm font-medium text-slate-700">Career Goals (comma-separated)</label>
                    <textarea id="student-goals" value={careerGoals} onChange={e => setCareerGoals(e.target.value)} rows={2} className="mt-1 block w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"></textarea>
                </div>

                <div className="flex justify-end gap-4 pt-4">
                    <button type="button" onClick={onClose} className="bg-slate-200 text-slate-800 font-bold py-2 px-4 rounded-lg hover:bg-slate-300 transition-colors">Cancel</button>
                    <button type="submit" className="bg-blue-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors">Save Student</button>
                </div>
            </form>
        </div>
      </div>
    </div>
  );
};

export default AddStudentModal;
