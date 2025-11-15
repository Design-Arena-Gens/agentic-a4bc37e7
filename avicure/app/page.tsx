'use client';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function RoleSelection() {
  const router = useRouter();
  const [selectedRole, setSelectedRole] = useState('');

  const roles = [
    { id: 'patient', name: 'Patient', icon: '👤', color: 'bg-blue-500', description: 'Book appointments, consult doctors' },
    { id: 'doctor', name: 'Doctor', icon: '👨‍⚕️', color: 'bg-green-500', description: 'Manage appointments, prescriptions' },
    { id: 'lab', name: 'Lab', icon: '🔬', color: 'bg-purple-500', description: 'Upload reports, manage tests' },
    { id: 'hospital', name: 'Hospital', icon: '🏥', color: 'bg-red-500', description: 'Manage facilities, staff' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center p-4">
      <div className="max-w-4xl w-full">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-800 mb-3">
            Avi<span className="text-blue-600">Cure</span>
          </h1>
          <p className="text-gray-600 text-lg">Your Complete Healthcare Solution</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {roles.map((role) => (
            <button
              key={role.id}
              onClick={() => router.push(`/auth/login?role=${role.id}`)}
              className={`${role.color} p-8 rounded-2xl shadow-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300 text-white group`}
            >
              <div className="text-6xl mb-4">{role.icon}</div>
              <h2 className="text-2xl font-bold mb-2">{role.name}</h2>
              <p className="text-white/90">{role.description}</p>
            </button>
          ))}
        </div>

        <div className="text-center mt-8 text-gray-600">
          <p className="text-sm">Powered by AI • Secure • HIPAA Compliant</p>
        </div>
      </div>
    </div>
  );
}
