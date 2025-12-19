
import React, { useState, useEffect } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { User, QRSession, QRData } from '../types';
import { saveSession } from '../utils/storage';

interface GenerateQRProps {
  user: User;
  onBack: () => void;
}

const GenerateQR: React.FC<GenerateQRProps> = ({ user, onBack }) => {
  const [formData, setFormData] = useState({
    className: '',
    subject: '',
    expiryMinutes: 2,
  });
  const [session, setSession] = useState<QRSession | null>(null);
  const [timeLeft, setTimeLeft] = useState(0);

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    const expiry = Date.now() + formData.expiryMinutes * 60000;
    const newSession: QRSession = {
      id: Math.random().toString(36).substr(2, 9),
      className: formData.className,
      subject: formData.subject,
      date: new Date().toLocaleDateString(),
      expiryTimestamp: expiry,
      teacherName: user.name,
    };
    saveSession(newSession);
    setSession(newSession);
    setTimeLeft(formData.expiryMinutes * 60);
  };

  useEffect(() => {
    if (!session || timeLeft <= 0) return;

    const timer = setInterval(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [session, timeLeft]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const qrValue = session ? JSON.stringify({
    sessionId: session.id,
    expiry: session.expiryTimestamp,
    subject: session.subject
  } as QRData) : '';

  return (
    <div className="max-w-xl mx-auto p-4 sm:p-6 lg:p-8">
      <button onClick={onBack} className="text-gray-400 hover:text-gray-600 mb-6 flex items-center gap-1 transition-colors">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        Back to Dashboard
      </button>

      {!session ? (
        <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Create Attendance Session</h2>
          <form onSubmit={handleGenerate} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Class Name</label>
              <input
                type="text"
                required
                className="w-full px-4 py-2 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="e.g. CS-202"
                onChange={e => setFormData({ ...formData, className: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Subject</label>
              <input
                type="text"
                required
                className="w-full px-4 py-2 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="e.g. Data Structures"
                onChange={e => setFormData({ ...formData, subject: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Expiry (Minutes)</label>
              <select
                className="w-full px-4 py-2 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500"
                onChange={e => setFormData({ ...formData, expiryMinutes: Number(e.target.value) })}
              >
                <option value="1">1 Minute</option>
                <option value="2">2 Minutes</option>
                <option value="5">5 Minutes</option>
                <option value="10">10 Minutes</option>
              </select>
            </div>
            <button type="submit" className="w-full bg-indigo-600 text-white py-3 rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-lg">
              Generate QR Code
            </button>
          </form>
        </div>
      ) : (
        <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100 text-center">
          <div className="mb-6">
            <h2 className="text-xl font-bold text-gray-900">{session.className}</h2>
            <p className="text-gray-500">{session.subject}</p>
          </div>

          <div className="flex justify-center mb-8 p-4 bg-gray-50 rounded-xl inline-block">
            {timeLeft > 0 ? (
              <QRCodeSVG value={qrValue} size={250} level="H" includeMargin={true} />
            ) : (
              <div className="w-[250px] h-[250px] flex flex-col items-center justify-center bg-red-50 text-red-500 rounded-lg">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <p className="font-bold">QR Expired</p>
              </div>
            )}
          </div>

          <div className="space-y-4">
            {timeLeft > 0 ? (
              <div className="bg-amber-50 text-amber-700 px-4 py-2 rounded-lg inline-block font-mono text-xl font-bold">
                Time Remaining: {formatTime(timeLeft)}
              </div>
            ) : (
              <p className="text-red-600 font-medium">This QR session has ended.</p>
            )}
            <p className="text-sm text-gray-400">Ask students to scan the code above using their mobile camera.</p>
            <button
              onClick={onBack}
              className="w-full mt-4 text-gray-500 hover:text-gray-700 font-medium transition-colors"
            >
              Done / Return to Dashboard
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default GenerateQR;
