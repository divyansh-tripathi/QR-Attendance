
import React, { useState, useEffect } from 'react';
import { User, UserRole } from './types';
import { getUser, saveUser } from './utils/storage';
import Navbar from './components/Navbar';
import RoleSelect from './pages/RoleSelect';
import Login from './pages/Login';
import TeacherDashboard from './pages/TeacherDashboard';
import StudentDashboard from './pages/StudentDashboard';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [selectedRole, setSelectedRole] = useState<UserRole | null>(null);

  // Load user from storage on mount
  useEffect(() => {
    const savedUser = getUser();
    if (savedUser) {
      setUser(savedUser);
    }
  }, []);

  const handleRoleSelect = (role: UserRole) => {
    setSelectedRole(role);
  };

  const handleLogin = (newUser: User) => {
    saveUser(newUser);
    setUser(newUser);
  };

  const handleLogout = () => {
    saveUser(null);
    setUser(null);
    setSelectedRole(null);
  };

  const renderContent = () => {
    // If logged in, show dashboard
    if (user) {
      return user.role === UserRole.TEACHER ? (
        <TeacherDashboard user={user} />
      ) : (
        <StudentDashboard user={user} />
      );
    }

    // If role selected but not logged in, show login form
    if (selectedRole) {
      return (
        <Login
          role={selectedRole}
          onLogin={handleLogin}
          onBack={() => setSelectedRole(null)}
        />
      );
    }

    // Otherwise, show role selection
    return <RoleSelect onSelect={handleRoleSelect} />;
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar user={user} onLogout={handleLogout} />
      <main>
        {renderContent()}
      </main>
      
      {/* Footer Info */}
      <footer className="py-8 text-center">
        <p className="text-xs text-gray-400">
          Frontend-only Demo System &bull; Uses LocalStorage &bull; No Backend Required
        </p>
      </footer>
    </div>
  );
};

export default App;
