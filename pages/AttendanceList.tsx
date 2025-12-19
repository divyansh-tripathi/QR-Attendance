
import React from 'react';
import { QRSession, AttendanceRecord } from '../types';
import { getAttendanceRecords } from '../utils/storage';

interface AttendanceListProps {
  session: QRSession;
  onBack: () => void;
}

const AttendanceList: React.FC<AttendanceListProps> = ({ session, onBack }) => {
  const records = getAttendanceRecords().filter(r => r.sessionId === session.id);

  return (
    <div className="max-w-4xl mx-auto p-4 sm:p-6 lg:p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <button onClick={onBack} className="text-gray-400 hover:text-gray-600 mb-2 flex items-center gap-1">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back
          </button>
          <h2 className="text-2xl font-bold text-gray-900">{session.className}: {session.subject}</h2>
          <p className="text-gray-500">Date: {session.date}</p>
        </div>
        <div className="bg-indigo-600 text-white px-4 py-2 rounded-xl text-center">
          <p className="text-xs uppercase font-bold tracking-wider opacity-75">Scans</p>
          <p className="text-2xl font-bold">{records.length}</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        {records.length === 0 ? (
          <div className="p-12 text-center text-gray-500">
            No attendance records found for this session yet.
          </div>
        ) : (
          <table className="w-full text-left">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase">Student Name</th>
                <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase">Timestamp</th>
                <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {records.map((record, idx) => (
                <tr key={idx} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 font-medium text-gray-900">{record.studentName}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{new Date(record.timestamp).toLocaleTimeString()}</td>
                  <td className="px-6 py-4 text-right">
                    <span className="bg-green-100 text-green-700 text-xs px-2 py-1 rounded-full font-medium">Verified</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default AttendanceList;
