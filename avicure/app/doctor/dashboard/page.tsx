'use client';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function DoctorDashboard() {
  const router = useRouter();
  const [userName] = useState('Dr. Sarah Johnson');

  const todayAppointments = [
    { id: 1, patient: 'Rahul Kumar', time: '10:00 AM', type: 'Video', status: 'upcoming' },
    { id: 2, patient: 'Priya Sharma', time: '11:30 AM', type: 'In-Person', status: 'upcoming' },
    { id: 3, patient: 'John Doe', time: '02:00 PM', type: 'Video', status: 'completed' },
    { id: 4, patient: 'Sneha Patel', time: '03:30 PM', type: 'Video', status: 'upcoming' },
  ];

  const stats = [
    { label: 'Today\'s Appointments', value: '8', icon: '📅', color: 'bg-blue-500' },
    { label: 'Total Patients', value: '342', icon: '👥', color: 'bg-green-500' },
    { label: 'Pending Reviews', value: '12', icon: '📝', color: 'bg-orange-500' },
    { label: 'Earnings (Month)', value: '₹45,000', icon: '💰', color: 'bg-purple-500' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                Avi<span className="text-green-600">Cure</span> <span className="text-gray-600 text-lg">Doctor Portal</span>
              </h1>
            </div>
            <div className="flex items-center gap-4">
              <button className="relative p-2 text-gray-600 hover:text-gray-900">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                </svg>
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center text-white text-xl">
                  👨‍⚕️
                </div>
                <div>
                  <div className="font-medium text-gray-900">{userName}</div>
                  <div className="text-xs text-gray-500">Cardiologist</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        {/* Welcome */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Welcome back, Dr. Johnson!</h2>
          <p className="text-gray-600">You have 8 appointments scheduled for today</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, idx) => (
            <div key={idx} className={`${stat.color} rounded-xl shadow-md p-6 text-white`}>
              <div className="text-4xl mb-2">{stat.icon}</div>
              <div className="text-3xl font-bold mb-1">{stat.value}</div>
              <div className="text-white/90">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Today's Appointments */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-md p-6">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold text-gray-900">Today's Appointments</h3>
                <button className="text-green-600 text-sm font-medium hover:underline">View Calendar</button>
              </div>
              <div className="space-y-4">
                {todayAppointments.map((apt) => (
                  <div key={apt.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-all">
                    <div className="flex justify-between items-start mb-3">
                      <div className="flex gap-3">
                        <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 text-xl">
                          👤
                        </div>
                        <div>
                          <h4 className="font-bold text-gray-900">{apt.patient}</h4>
                          <div className="flex gap-3 mt-1 text-sm text-gray-600">
                            <span>🕐 {apt.time}</span>
                            <span>{apt.type === 'Video' ? '📹' : '🏥'} {apt.type}</span>
                          </div>
                        </div>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        apt.status === 'completed'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-blue-100 text-blue-700'
                      }`}>
                        {apt.status}
                      </span>
                    </div>
                    {apt.status === 'upcoming' && (
                      <div className="flex gap-2">
                        <button className="flex-1 bg-green-600 text-white py-2 rounded-lg text-sm font-medium hover:bg-green-700">
                          {apt.type === 'Video' ? 'Start Video Call' : 'Mark as Started'}
                        </button>
                        <button className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium hover:bg-gray-50">
                          View Details
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white rounded-xl shadow-md p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <button className="w-full p-4 bg-green-50 border border-green-200 rounded-lg hover:bg-green-100 transition-all text-left">
                  <div className="font-medium text-gray-900">📝 Write Prescription</div>
                  <div className="text-sm text-gray-600 mt-1">Create new prescription</div>
                </button>
                <button className="w-full p-4 bg-blue-50 border border-blue-200 rounded-lg hover:bg-blue-100 transition-all text-left">
                  <div className="font-medium text-gray-900">📅 Manage Schedule</div>
                  <div className="text-sm text-gray-600 mt-1">Update availability</div>
                </button>
                <button className="w-full p-4 bg-purple-50 border border-purple-200 rounded-lg hover:bg-purple-100 transition-all text-left">
                  <div className="font-medium text-gray-900">👥 View Patients</div>
                  <div className="text-sm text-gray-600 mt-1">Patient history</div>
                </button>
                <button className="w-full p-4 bg-orange-50 border border-orange-200 rounded-lg hover:bg-orange-100 transition-all text-left">
                  <div className="font-medium text-gray-900">💰 Earnings Report</div>
                  <div className="text-sm text-gray-600 mt-1">View financial details</div>
                </button>
              </div>
            </div>

            <div className="bg-gradient-to-br from-green-500 to-teal-600 rounded-xl shadow-md p-6 text-white">
              <h3 className="text-lg font-bold mb-3">Profile Completion</h3>
              <div className="relative pt-1">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm">85% Complete</span>
                </div>
                <div className="overflow-hidden h-2 text-xs flex rounded bg-white/30">
                  <div style={{ width: '85%' }} className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-white"></div>
                </div>
              </div>
              <button className="mt-4 w-full bg-white text-green-600 py-2 rounded-lg font-medium hover:bg-gray-50 transition-all">
                Complete Profile
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
