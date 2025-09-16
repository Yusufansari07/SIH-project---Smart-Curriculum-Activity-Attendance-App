
import React, { useState, useContext } from 'react';
import type { UserRole } from '../types';
import { DataContext } from '../context/DataContext';

interface LoginScreenProps {
  onLogin: (userId: string, role: UserRole) => void;
}

const LoginScreen: React.FC<LoginScreenProps> = ({ onLogin }) => {
  const [selectedRole, setSelectedRole] = useState<UserRole>('student');
  const [selectedUserId, setSelectedUserId] = useState<string>('');
  const { students, teachers, admins } = useContext(DataContext);

  const handleRoleSelect = (role: UserRole) => {
    setSelectedRole(role);
    setSelectedUserId(''); // Reset user selection
  };

  const getUserOptions = () => {
    switch (selectedRole) {
      case 'student':
        return students;
      case 'teacher':
        return teachers;
      case 'admin':
        return admins;
      default:
        return [];
    }
  };

  const users = getUserOptions();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedUserId) {
      onLogin(selectedUserId, selectedRole);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-500 to-teal-400">
      <div className="w-full max-w-md p-8 space-y-8 bg-white rounded-2xl shadow-2xl">
        <div className="text-center">
          <h1 className="text-3xl font-extrabold text-slate-900">Welcome to Smart Curriculum</h1>
          <p className="mt-2 text-sm text-slate-600">Please select your role to sign in</p>
        </div>
        
        <div className="flex justify-center gap-4">
          {(['student', 'teacher', 'admin'] as UserRole[]).map(role => (
            <button
              key={role}
              onClick={() => handleRoleSelect(role)}
              className={`px-4 py-2 text-sm font-semibold rounded-full transition-all duration-300 ${
                selectedRole === role
                  ? 'bg-blue-600 text-white shadow-lg scale-105'
                  : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
              }`}
            >
              {role.charAt(0).toUpperCase() + role.slice(1)}
            </button>
          ))}
        </div>
        
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div>
            <label htmlFor="user-select" className="block text-sm font-medium text-slate-700">Select User</label>
            <select
              id="user-select"
              value={selectedUserId}
              onChange={(e) => setSelectedUserId(e.target.value)}
              className="mt-1 block w-full pl-3 pr-10 py-2.5 text-base border-slate-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-lg bg-white text-slate-900 shadow-sm"
              required
            >
              <option value="" disabled>-- Select a user --</option>
              {users.map(user => (
                <option key={user.id} value={user.id}>{user.name}</option>
              ))}
            </select>
          </div>
          
          <div>
            <button
              type="submit"
              disabled={!selectedUserId}
              className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-lg text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-blue-300 disabled:cursor-not-allowed transition-colors"
            >
              Login
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LoginScreen;