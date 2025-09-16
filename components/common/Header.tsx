
import React from 'react';
import type { User } from '../../types';
import { LogOut, Bell } from 'lucide-react'; // Using class components, so no real dependency is added

const PowerIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M18.36 6.64a9 9 0 1 1-12.73 0"></path>
        <line x1="12" y1="2" x2="12" y2="12"></line>
    </svg>
);

const BellIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"></path>
        <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"></path>
    </svg>
);

interface HeaderProps {
  user: User;
  onLogout: () => void;
  title: string;
}

const Header: React.FC<HeaderProps> = ({ user, onLogout, title }) => {
  return (
    <header className="bg-slate-100 border-b border-slate-200 p-4 flex justify-between items-center">
      <h1 className="text-2xl font-bold text-slate-900">{title}</h1>
      <div className="flex items-center gap-6">
        <button className="text-slate-500 hover:text-blue-600 relative transition-colors">
          <BellIcon className="w-6 h-6" />
          <span className="absolute -top-1 -right-1 flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
          </span>
        </button>
        <div className="flex items-center gap-3">
          <img src={user.avatarUrl} alt={user.name} className="w-10 h-10 rounded-full" />
          <div>
            <p className="font-semibold text-slate-800">{user.name}</p>
            <p className="text-sm text-slate-500 capitalize">{user.role}</p>
          </div>
        </div>
        <button
          onClick={onLogout}
          className="flex items-center gap-2 text-slate-500 hover:text-red-600 transition-colors"
          aria-label="Logout"
        >
          <PowerIcon className="w-6 h-6" />
        </button>
      </div>
    </header>
  );
};

export default Header;