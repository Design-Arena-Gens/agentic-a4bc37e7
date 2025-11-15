'use client';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function HospitalDashboard() {
  const router = useRouter();
  const [hospitalName] = useState('City Hospital');

  const stats = [
    { label: 'Total Beds', value: '250', icon: '🛏️', color: 'bg-blue-500', subtext: '180 occupied' },
    { label: 'Doctors', value: '45', icon: '👨‍⚕️', color: 'bg-green-500', subtext: '38 on duty' },
    { label: 'Patients Today', value: '124', icon: '👥', color: 'bg-purple-500', subtext: '12 admitted' },
    { label: 'Revenue (Month)', value: '₹24.5L', icon: '💰', color: 'bg-orange-500', subtext: '+15% vs last' },
  ];

  const recentAdmissions = [
    { id: 1, patient: 'Rahul Kumar', ward: 'ICU', doctor: 'Dr. Sarah', time: '2 hours ago' },
    { id: 2, patient: 'Priya Sharma', ward: 'General Ward', doctor: 'Dr. Michael', time: '4 hours ago' },
    { id: 3, patient: 'John Doe', ward: 'Private Room', doctor: 'Dr. Priya', time: '6 hours ago' },
  ];

  const departments = [
    { name: 'Emergency', status: 'busy', patients: 12, capacity: 15 },
    { name: 'ICU', status: 'critical', patients: 18, capacity: 20 },
    { name: 'General Ward', status: 'normal', patients: 45, capacity: 80 },
    { name: 'Maternity', status: 'normal', patients: 8, capacity: 15 },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                Avi<span className="text-red-600">Cure</span> <span className="text-gray-600 text-lg">Hospital Portal</span>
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
                <div className="w-10 h-10 bg-red-500 rounded-full flex items-center justify-center text-white text-xl">
                  🏥
                </div>
                <div>
                  <div className="font-medium text-gray-900">{hospitalName}</div>
                  <div className="text-xs text-gray-500">Multi-Specialty Hospital</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Hospital Overview</h2>
          <p className="text-gray-600">Real-time hospital management dashboard</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, idx) => (
            <div key={idx} className={`${stat.color} rounded-xl shadow-md p-6 text-white`}>
              <div className="text-4xl mb-2">{stat.icon}</div>
              <div className="text-3xl font-bold mb-1">{stat.value}</div>
              <div className="text-white/90">{stat.label}</div>
              <div className="text-sm text-white/70 mt-2">{stat.subtext}</div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Recent Admissions */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-xl shadow-md p-6">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold text-gray-900">Recent Admissions</h3>
                <button className="text-red-600 text-sm font-medium hover:underline">View All</button>
              </div>
              <div className="space-y-4">
                {recentAdmissions.map((admission) => (
                  <div key={admission.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-all">
                    <div className="flex justify-between items-start">
                      <div className="flex gap-3">
                        <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center text-red-600 text-xl">
                          👤
                        </div>
                        <div>
                          <h4 className="font-bold text-gray-900">{admission.patient}</h4>
                          <p className="text-sm text-gray-600">Ward: {admission.ward}</p>
                          <p className="text-sm text-gray-500">Attending: {admission.doctor}</p>
                        </div>
                      </div>
                      <span className="text-xs text-gray-500">{admission.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Department Status */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-6">Department Status</h3>
              <div className="space-y-4">
                {departments.map((dept, idx) => (
                  <div key={idx} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex justify-between items-center mb-2">
                      <h4 className="font-bold text-gray-900">{dept.name}</h4>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        dept.status === 'critical' ? 'bg-red-100 text-red-700' :
                        dept.status === 'busy' ? 'bg-yellow-100 text-yellow-700' :
                        'bg-green-100 text-green-700'
                      }`}>
                        {dept.status}
                      </span>
                    </div>
                    <div className="flex justify-between items-center text-sm text-gray-600 mb-2">
                      <span>Occupancy</span>
                      <span className="font-medium">{dept.patients}/{dept.capacity}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full ${
                          (dept.patients / dept.capacity) > 0.8 ? 'bg-red-500' :
                          (dept.patients / dept.capacity) > 0.6 ? 'bg-yellow-500' :
                          'bg-green-500'
                        }`}
                        style={{ width: `${(dept.patients / dept.capacity) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Actions & Alerts */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white rounded-xl shadow-md p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <button className="w-full p-4 bg-red-50 border border-red-200 rounded-lg hover:bg-red-100 transition-all text-left">
                  <div className="font-medium text-gray-900">🚨 Emergency Alert</div>
                  <div className="text-sm text-gray-600 mt-1">Trigger emergency response</div>
                </button>
                <button className="w-full p-4 bg-blue-50 border border-blue-200 rounded-lg hover:bg-blue-100 transition-all text-left">
                  <div className="font-medium text-gray-900">🛏️ Bed Management</div>
                  <div className="text-sm text-gray-600 mt-1">View bed availability</div>
                </button>
                <button className="w-full p-4 bg-green-50 border border-green-200 rounded-lg hover:bg-green-100 transition-all text-left">
                  <div className="font-medium text-gray-900">👨‍⚕️ Staff Directory</div>
                  <div className="text-sm text-gray-600 mt-1">View all staff</div>
                </button>
                <button className="w-full p-4 bg-purple-50 border border-purple-200 rounded-lg hover:bg-purple-100 transition-all text-left">
                  <div className="font-medium text-gray-900">📊 Reports</div>
                  <div className="text-sm text-gray-600 mt-1">Generate reports</div>
                </button>
              </div>
            </div>

            <div className="bg-gradient-to-br from-red-500 to-pink-600 rounded-xl shadow-md p-6 text-white">
              <h3 className="text-lg font-bold mb-3">System Alerts</h3>
              <div className="space-y-3 text-sm">
                <div className="p-3 bg-white/10 rounded-lg">
                  <div className="font-medium">⚠️ ICU at 90% capacity</div>
                  <div className="text-xs mt-1 text-white/80">2 beds available</div>
                </div>
                <div className="p-3 bg-white/10 rounded-lg">
                  <div className="font-medium">✅ Oxygen levels normal</div>
                  <div className="text-xs mt-1 text-white/80">All systems operational</div>
                </div>
                <div className="p-3 bg-white/10 rounded-lg">
                  <div className="font-medium">📦 Inventory alert</div>
                  <div className="text-xs mt-1 text-white/80">5 items low stock</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
