'use client';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function DoctorProfile({ params }: { params: { id: string } }) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('about');

  const doctor = {
    id: params.id,
    name: 'Dr. Sarah Johnson',
    specialty: 'Cardiologist',
    experience: '15 years',
    rating: 4.8,
    reviews: 245,
    fee: 500,
    languages: ['English', 'Hindi', 'Bengali'],
    education: [
      { degree: 'MBBS', institution: 'Harvard Medical School', year: '2005' },
      { degree: 'MD Cardiology', institution: 'Johns Hopkins University', year: '2008' },
    ],
    about: 'Dr. Sarah Johnson is a highly experienced cardiologist with over 15 years of practice. She specializes in interventional cardiology and has performed over 2000 successful procedures. Dr. Johnson is known for her patient-centric approach and dedication to providing the best care possible.',
    services: [
      'Heart Disease Consultation',
      'ECG & Echo Cardiography',
      'Angiography',
      'Cardiac Catheterization',
      'Preventive Cardiology',
    ],
    availability: 'Mon-Sat: 9:00 AM - 6:00 PM',
    image: '👩‍⚕️',
  };

  const reviews = [
    {
      id: 1,
      patient: 'Rahul M.',
      rating: 5,
      date: '2 weeks ago',
      comment: 'Excellent doctor! Very patient and explains everything clearly. Highly recommended.',
    },
    {
      id: 2,
      patient: 'Priya S.',
      rating: 5,
      date: '1 month ago',
      comment: 'Dr. Johnson is amazing. She took the time to listen to all my concerns and provided great treatment.',
    },
    {
      id: 3,
      patient: 'John D.',
      rating: 4,
      date: '2 months ago',
      comment: 'Very professional and knowledgeable. The wait time was a bit long but worth it.',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8">
          <button onClick={() => router.back()} className="flex items-center gap-2 text-gray-600 hover:text-gray-900">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Search
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
        {/* Doctor Header Card */}
        <div className="bg-white rounded-xl shadow-md p-6 mb-6">
          <div className="flex gap-6">
            <div className="w-32 h-32 bg-blue-100 rounded-full flex items-center justify-center text-6xl flex-shrink-0">
              {doctor.image}
            </div>
            <div className="flex-1">
              <div className="flex justify-between items-start">
                <div>
                  <h1 className="text-3xl font-bold text-gray-900">{doctor.name}</h1>
                  <p className="text-xl text-gray-600 mt-1">{doctor.specialty}</p>
                  <div className="flex items-center gap-4 mt-3">
                    <div className="flex items-center gap-1">
                      <span className="text-yellow-500 text-xl">⭐</span>
                      <span className="font-bold text-lg">{doctor.rating}</span>
                      <span className="text-gray-500">({doctor.reviews} reviews)</span>
                    </div>
                    <span className="text-gray-500">🎓 {doctor.experience} experience</span>
                  </div>
                  <div className="flex flex-wrap gap-2 mt-3">
                    {doctor.languages.map((lang, idx) => (
                      <span key={idx} className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full">
                        🗣️ {lang}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-bold text-gray-900">₹{doctor.fee}</div>
                  <p className="text-sm text-gray-500">Consultation Fee</p>
                  <button
                    onClick={() => router.push(`/patient/booking/${doctor.id}`)}
                    className="mt-4 bg-blue-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-blue-700 transition-all"
                  >
                    Book Appointment
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-gray-200">
            <div className="flex items-center gap-2 text-gray-600">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>{doctor.availability}</span>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-xl shadow-md mb-6">
          <div className="border-b border-gray-200">
            <div className="flex">
              {['about', 'education', 'services', 'reviews'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-6 py-4 font-medium capitalize transition-all ${
                    activeTab === tab
                      ? 'border-b-2 border-blue-600 text-blue-600'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="p-6">
            {activeTab === 'about' && (
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">About Dr. {doctor.name.split(' ')[1]}</h3>
                <p className="text-gray-600 leading-relaxed">{doctor.about}</p>
              </div>
            )}

            {activeTab === 'education' && (
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Education & Qualifications</h3>
                <div className="space-y-4">
                  {doctor.education.map((edu, idx) => (
                    <div key={idx} className="flex gap-4 p-4 bg-gray-50 rounded-lg">
                      <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 flex-shrink-0">
                        🎓
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900">{edu.degree}</h4>
                        <p className="text-gray-600">{edu.institution}</p>
                        <p className="text-sm text-gray-500 mt-1">Graduated: {edu.year}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'services' && (
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Services Offered</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {doctor.services.map((service, idx) => (
                    <div key={idx} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                      <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
                        ✓
                      </div>
                      <span className="text-gray-700">{service}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'reviews' && (
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Patient Reviews ({reviews.length})</h3>
                <div className="space-y-4">
                  {reviews.map((review) => (
                    <div key={review.id} className="p-4 bg-gray-50 rounded-lg">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <div className="font-bold text-gray-900">{review.patient}</div>
                          <div className="flex items-center gap-1 mt-1">
                            {[...Array(review.rating)].map((_, i) => (
                              <span key={i} className="text-yellow-500">⭐</span>
                            ))}
                          </div>
                        </div>
                        <span className="text-sm text-gray-500">{review.date}</span>
                      </div>
                      <p className="text-gray-600">{review.comment}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
