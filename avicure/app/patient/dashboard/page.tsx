'use client';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function PatientDashboard() {
  const router = useRouter();
  const [userName] = useState('John');

  const quickActions = [
    { id: 'doctor', name: 'Find Doctor', icon: '👨‍⚕️', color: 'bg-blue-500', route: '/patient/search?type=doctor' },
    { id: 'lab', name: 'Book Lab Test', icon: '🔬', color: 'bg-purple-500', route: '/patient/search?type=lab' },
    { id: 'medicine', name: 'Order Medicine', icon: '💊', color: 'bg-green-500', route: '/patient/medicine' },
    { id: 'reports', name: 'My Reports', icon: '📄', color: 'bg-orange-500', route: '/patient/reports' },
  ];

  const upcomingAppointments = [
    { id: 1, doctor: 'Dr. Sarah Johnson', specialty: 'Cardiologist', date: '2025-11-16', time: '10:00 AM', status: 'confirmed' },
    { id: 2, doctor: 'Dr. Michael Chen', specialty: 'Dermatologist', date: '2025-11-18', time: '2:30 PM', status: 'pending' },
  ];

  const recentActivities = [
    { id: 1, text: 'Lab report uploaded - Blood Test', date: '2 days ago', type: 'report' },
    { id: 2, text: 'Appointment completed with Dr. Sarah', date: '5 days ago', type: 'appointment' },
    { id: 3, text: 'Prescription added - Antibiotics', date: '1 week ago', type: 'prescription' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                Avi<span className="text-blue-600">Cure</span>
              </h1>
            </div>
            <div className="flex items-center gap-4">
              <button className="relative p-2 text-gray-600 hover:text-gray-900">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                </svg>
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>
              <button className="flex items-center gap-2 text-gray-700 hover:text-gray-900">
                <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white font-medium">
                  {userName[0]}
                </div>
                <span className="font-medium">{userName}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        {/* Greeting */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Welcome back, {userName}!</h2>
          <p className="text-gray-600">Here's your health summary for today</p>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {quickActions.map((action) => (
            <button
              key={action.id}
              onClick={() => router.push(action.route)}
              className={`${action.color} p-6 rounded-xl shadow-md hover:shadow-lg transform hover:scale-105 transition-all text-white`}
            >
              <div className="text-4xl mb-2">{action.icon}</div>
              <div className="font-medium">{action.name}</div>
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Upcoming Appointments */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-md p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-bold text-gray-900">Upcoming Appointments</h3>
                <button className="text-blue-600 text-sm font-medium hover:underline">View All</button>
              </div>
              <div className="space-y-4">
                {upcomingAppointments.map((apt) => (
                  <div key={apt.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-all">
                    <div className="flex justify-between items-start">
                      <div className="flex gap-3">
                        <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 text-xl">
                          👨‍⚕️
                        </div>
                        <div>
                          <h4 className="font-bold text-gray-900">{apt.doctor}</h4>
                          <p className="text-sm text-gray-600">{apt.specialty}</p>
                          <div className="flex gap-3 mt-2 text-sm text-gray-500">
                            <span className="flex items-center gap-1">
                              📅 {apt.date}
                            </span>
                            <span className="flex items-center gap-1">
                              🕐 {apt.time}
                            </span>
                          </div>
                        </div>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        apt.status === 'confirmed' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                      }`}>
                        {apt.status}
                      </span>
                    </div>
                    <div className="flex gap-2 mt-4">
                      <button className="flex-1 bg-blue-600 text-white py-2 rounded-lg text-sm font-medium hover:bg-blue-700">
                        Join Video Call
                      </button>
                      <button className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium hover:bg-gray-50">
                        Reschedule
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-md p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Recent Activity</h3>
              <div className="space-y-4">
                {recentActivities.map((activity) => (
                  <div key={activity.id} className="flex gap-3">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                      activity.type === 'report' ? 'bg-purple-100 text-purple-600' :
                      activity.type === 'appointment' ? 'bg-blue-100 text-blue-600' :
                      'bg-green-100 text-green-600'
                    }`}>
                      {activity.type === 'report' ? '📄' : activity.type === 'appointment' ? '✅' : '💊'}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900">{activity.text}</p>
                      <p className="text-xs text-gray-500 mt-1">{activity.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Health Stats */}
            <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl shadow-md p-6 mt-6 text-white">
              <h3 className="text-lg font-bold mb-4">Health Stats</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm">Total Appointments</span>
                  <span className="text-2xl font-bold">24</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Lab Reports</span>
                  <span className="text-2xl font-bold">12</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Prescriptions</span>
                  <span className="text-2xl font-bold">8</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
