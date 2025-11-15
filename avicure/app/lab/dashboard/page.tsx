'use client';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function LabDashboard() {
  const router = useRouter();
  const [labName] = useState('PathLab Diagnostics');

  const pendingTests = [
    { id: 1, patient: 'Rahul Kumar', test: 'Complete Blood Count', time: '09:30 AM', status: 'pending' },
    { id: 2, patient: 'Priya Sharma', test: 'Lipid Profile', time: '10:00 AM', status: 'in-progress' },
    { id: 3, patient: 'John Doe', test: 'Thyroid Test', time: '11:00 AM', status: 'pending' },
  ];

  const stats = [
    { label: 'Tests Today', value: '24', icon: '🧪', color: 'bg-purple-500' },
    { label: 'Pending Reports', value: '8', icon: '📄', color: 'bg-orange-500' },
    { label: 'Total Tests (Month)', value: '456', icon: '📊', color: 'bg-blue-500' },
    { label: 'Revenue (Month)', value: '₹1,28,000', icon: '💰', color: 'bg-green-500' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                Avi<span className="text-purple-600">Cure</span> <span className="text-gray-600 text-lg">Lab Portal</span>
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
                <div className="w-10 h-10 bg-purple-500 rounded-full flex items-center justify-center text-white text-xl">
                  🔬
                </div>
                <div>
                  <div className="font-medium text-gray-900">{labName}</div>
                  <div className="text-xs text-gray-500">Diagnostic Center</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Welcome back, {labName}!</h2>
          <p className="text-gray-600">You have 24 tests scheduled for today</p>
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
          {/* Pending Tests */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-md p-6">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold text-gray-900">Today's Tests</h3>
                <button className="text-purple-600 text-sm font-medium hover:underline">View All</button>
              </div>
              <div className="space-y-4">
                {pendingTests.map((test) => (
                  <div key={test.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-all">
                    <div className="flex justify-between items-start mb-3">
                      <div className="flex gap-3">
                        <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center text-purple-600 text-xl">
                          👤
                        </div>
                        <div>
                          <h4 className="font-bold text-gray-900">{test.patient}</h4>
                          <p className="text-gray-600 text-sm">{test.test}</p>
                          <p className="text-gray-500 text-sm mt-1">🕐 {test.time}</p>
                        </div>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        test.status === 'pending'
                          ? 'bg-yellow-100 text-yellow-700'
                          : 'bg-blue-100 text-blue-700'
                      }`}>
                        {test.status}
                      </span>
                    </div>
                    <div className="flex gap-2">
                      {test.status === 'pending' && (
                        <button className="flex-1 bg-purple-600 text-white py-2 rounded-lg text-sm font-medium hover:bg-purple-700">
                          Start Test
                        </button>
                      )}
                      {test.status === 'in-progress' && (
                        <button className="flex-1 bg-green-600 text-white py-2 rounded-lg text-sm font-medium hover:bg-green-700">
                          Upload Report
                        </button>
                      )}
                      <button className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium hover:bg-gray-50">
                        View Details
                      </button>
                    </div>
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
                <button className="w-full p-4 bg-purple-50 border border-purple-200 rounded-lg hover:bg-purple-100 transition-all text-left">
                  <div className="font-medium text-gray-900">📤 Upload Report</div>
                  <div className="text-sm text-gray-600 mt-1">Upload test results</div>
                </button>
                <button className="w-full p-4 bg-blue-50 border border-blue-200 rounded-lg hover:bg-blue-100 transition-all text-left">
                  <div className="font-medium text-gray-900">🧪 Add New Test</div>
                  <div className="text-sm text-gray-600 mt-1">Register new test</div>
                </button>
                <button className="w-full p-4 bg-green-50 border border-green-200 rounded-lg hover:bg-green-100 transition-all text-left">
                  <div className="font-medium text-gray-900">📊 Test Catalog</div>
                  <div className="text-sm text-gray-600 mt-1">Manage test packages</div>
                </button>
                <button className="w-full p-4 bg-orange-50 border border-orange-200 rounded-lg hover:bg-orange-100 transition-all text-left">
                  <div className="font-medium text-gray-900">💰 Revenue Report</div>
                  <div className="text-sm text-gray-600 mt-1">View financial details</div>
                </button>
              </div>
            </div>

            <div className="bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl shadow-md p-6 text-white">
              <h3 className="text-lg font-bold mb-3">Recent Activity</h3>
              <div className="space-y-3 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                  <span>8 reports uploaded today</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                  <span>12 new test bookings</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                  <span>24 tests completed</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
