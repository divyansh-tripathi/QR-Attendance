
import React, { useState } from 'react';
import { User, AttendanceRecord, QRSession } from '../types';
import { getAttendanceRecords, getSessions } from '../utils/storage';
import ScanQR from './ScanQR';

interface StudentDashboardProps {
  user: User;
}

const StudentDashboard: React.FC<StudentDashboardProps> = ({ user }) => {
  const [isScanning, setIsScanning] = useState(false);
  const records = getAttendanceRecords().filter(r => r.studentName === user.name).reverse();
  const allSessions = getSessions();

  const getSessionInfo = (sessionId: string): QRSession | undefined => {
    return allSessions.find(s => s.id === sessionId);
  };

  if (isScanning) {
    return <ScanQR user={user} onBack={() => setIsScanning(false)} />;
  }

  return (
    <div className="max-w-4xl mx-auto p-4 sm:p-6 lg:p-8">
      <div className="bg-indigo-600 rounded-3xl p-8 mb-8 text-white shadow-xl relative overflow-hidden">
        <div className="relative z-10">
          <p className="text-indigo-100 text-sm font-medium mb-1 uppercase tracking-wider">Student Portal</p>
          <h1 className="text-3xl font-bold mb-6">Hello, {user.name}!</h1>
          <button
            onClick={() => setIsScanning(true)}
            className="bg-white text-indigo-600 px-8 py-3 rounded-2xl font-bold flex items-center gap-2 hover:bg-indigo-50 transition-all shadow-lg active:scale-95"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z" />
            </svg>
            Scan Class QR
          </button>
        </div>
        {/* Background blobs for style */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500 rounded-full -mr-20 -mt-20 opacity-50 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-indigo-400 rounded-full -ml-10 -mb-10 opacity-30 blur-2xl"></div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-8">
        <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
          <p className="text-xs font-bold text-gray-400 uppercase">My Attendances</p>
          <p className="text-2xl font-bold text-gray-900">{records.length}</p>
        </div>
        <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
          <p className="text-xs font-bold text-gray-400 uppercase">Latest Class</p>
          <p className="text-lg font-bold text-gray-900 truncate">
            {records[0] ? getSessionInfo(records[0].sessionId)?.className || 'N/A' : 'No records'}
          </p>
        </div>
      </div>

      <h3 className="font-bold text-gray-900 mb-4 px-1">My History</h3>
      <div className="space-y-3">
        {records.length === 0 ? (
          <div className="bg-white p-12 text-center rounded-2xl border-2 border-dashed border-gray-100">
            <p className="text-gray-400">You haven't scanned any QR codes yet.</p>
          </div>
        ) : (
          records.map((record, idx) => {
            const session = getSessionInfo(record.sessionId);
            return (
              <div key={idx} className="bg-white p-4 rounded-2xl border border-gray-100 flex justify-between items-center shadow-sm">
                <div>
                  <h4 className="font-bold text-gray-900">{session?.className || 'Deleted Session'}</h4>
                  <p className="text-sm text-gray-500">{session?.subject || 'N/A'}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs font-medium text-indigo-600">{new Date(record.timestamp).toLocaleDateString()}</p>
                  <p className="text-xs text-gray-400">{new Date(record.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default StudentDashboard;
