
import React from 'react';
import { UserRole } from '../types';

interface RoleSelectProps {
  onSelect: (role: UserRole) => void;
}

const RoleSelect: React.FC<RoleSelectProps> = ({ onSelect }) => {
  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center p-4">
      <div className="max-w-md w-full text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome to QR Attend</h1>
        <p className="text-gray-600 mb-8">Choose your role to get started with the attendance system.</p>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <button
            onClick={() => onSelect(UserRole.TEACHER)}
            className="group p-6 bg-white border-2 border-transparent hover:border-indigo-600 rounded-2xl shadow-sm transition-all duration-200 text-left"
          >
            <div className="bg-indigo-100 p-3 rounded-xl w-fit mb-4 group-hover:bg-indigo-600 transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-indigo-600 group-hover:text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path d="M12 14l9-5-9-5-9 5 9 5z" />
                <path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222" />
              </svg>
            </div>
            <h2 className="text-xl font-bold text-gray-900 mb-1">Teacher</h2>
            <p className="text-sm text-gray-500">Manage classes, generate QR codes, and view logs.</p>
          </button>

          <button
            onClick={() => onSelect(UserRole.STUDENT)}
            className="group p-6 bg-white border-2 border-transparent hover:border-indigo-600 rounded-2xl shadow-sm transition-all duration-200 text-left"
          >
            <div className="bg-indigo-100 p-3 rounded-xl w-fit mb-4 group-hover:bg-indigo-600 transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-indigo-600 group-hover:text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
            <h2 className="text-xl font-bold text-gray-900 mb-1">Student</h2>
            <p className="text-sm text-gray-500">Scan QR codes and track your personal attendance.</p>
          </button>
        </div>
      </div>
    </div>
  );
};

export default RoleSelect;
