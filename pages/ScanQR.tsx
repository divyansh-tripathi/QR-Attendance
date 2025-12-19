
import React, { useState, useEffect } from 'react';
import { Scanner } from '@yudiel/react-qr-scanner';
import { User, QRData, AttendanceRecord } from '../types';
import { saveAttendance, getAttendanceRecords } from '../utils/storage';

interface ScanQRProps {
  user: User;
  onBack: () => void;
}

const ScanQR: React.FC<ScanQRProps> = ({ user, onBack }) => {
  const [status, setStatus] = useState<'IDLE' | 'SUCCESS' | 'ERROR'>('IDLE');
  const [message, setMessage] = useState('');

  const handleScan = (text: string) => {
    if (status !== 'IDLE') return;

    try {
      const data: QRData = JSON.parse(text);
      const now = Date.now();

      // 1. Check expiry
      if (now > data.expiry) {
        setStatus('ERROR');
        setMessage('This QR code has expired.');
        return;
      }

      // 2. Check for duplicate scan
      const existing = getAttendanceRecords().find(
        r => r.sessionId === data.sessionId && r.studentName === user.name
      );
      if (existing) {
        setStatus('ERROR');
        setMessage('You have already scanned this attendance.');
        return;
      }

      // 3. Success
      const record: AttendanceRecord = {
        sessionId: data.sessionId,
        studentName: user.name,
        timestamp: new Date().toISOString()
      };
      saveAttendance(record);
      setStatus('SUCCESS');
      setMessage(`Successfully marked attendance for ${data.subject}!`);

    } catch (err) {
      console.error(err);
      setStatus('ERROR');
      setMessage('Invalid QR Code. Please try again.');
    }
  };

  const resetScanner = () => {
    setStatus('IDLE');
    setMessage('');
  };

  return (
    <div className="max-w-md mx-auto p-4 sm:p-6 flex flex-col items-center justify-center min-h-[calc(100vh-64px)]">
      <button onClick={onBack} className="self-start text-gray-400 hover:text-gray-600 mb-8 flex items-center gap-1">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        Cancel
      </button>

      <div className="w-full relative bg-white rounded-3xl shadow-xl overflow-hidden p-6 border border-gray-100">
        <h2 className="text-xl font-bold text-gray-900 mb-4 text-center">Scan Classroom QR</h2>
        
        <div className="aspect-square w-full bg-gray-900 rounded-2xl overflow-hidden relative border-4 border-indigo-600/20">
          {status === 'IDLE' ? (
            <Scanner
              onResult={(text) => handleScan(text)}
              onError={(error) => console.log(error?.message)}
              options={{ delayBetweenScanAttempts: 1000 }}
            />
          ) : (
            <div className={`w-full h-full flex flex-col items-center justify-center p-8 text-center ${
              status === 'SUCCESS' ? 'bg-green-50' : 'bg-red-50'
            }`}>
              <div className={`w-20 h-20 rounded-full flex items-center justify-center mb-4 ${
                status === 'SUCCESS' ? 'bg-green-500' : 'bg-red-500'
              }`}>
                {status === 'SUCCESS' ? (
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                ) : (
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                )}
              </div>
              <h3 className={`text-xl font-bold mb-2 ${
                status === 'SUCCESS' ? 'text-green-800' : 'text-red-800'
              }`}>
                {status === 'SUCCESS' ? 'Attendance Marked!' : 'Scan Failed'}
              </h3>
              <p className={`mb-6 text-sm ${
                status === 'SUCCESS' ? 'text-green-600' : 'text-red-600'
              }`}>
                {message}
              </p>
              
              <div className="flex flex-col w-full gap-2">
                <button
                  onClick={onBack}
                  className={`w-full py-3 rounded-xl font-bold text-white shadow-lg transition-transform active:scale-95 ${
                    status === 'SUCCESS' ? 'bg-green-600 hover:bg-green-700' : 'bg-red-600 hover:bg-red-700'
                  }`}
                >
                  Return to Dashboard
                </button>
                {status === 'ERROR' && (
                  <button
                    onClick={resetScanner}
                    className="w-full py-3 rounded-xl font-bold text-gray-500 hover:bg-gray-100 transition-colors"
                  >
                    Try Again
                  </button>
                )}
              </div>
            </div>
          )}
          
          {status === 'IDLE' && (
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 border-2 border-indigo-500/50 rounded-lg"></div>
              <div className="absolute top-0 w-full h-1 bg-indigo-500/30 animate-[scan_2s_linear_infinite]"></div>
            </div>
          )}
        </div>
        
        <p className="mt-4 text-xs text-gray-400 text-center">
          {status === 'IDLE' ? 'Point your camera at the teacher\'s QR code.' : ''}
        </p>
      </div>

      <style>{`
        @keyframes scan {
          0% { top: 0; }
          100% { top: 100%; }
        }
      `}</style>
    </div>
  );
};

export default ScanQR;
