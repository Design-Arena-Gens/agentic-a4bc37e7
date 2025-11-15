'use client';
import { useRouter, useSearchParams } from 'next/navigation';
import { useState, Suspense } from 'react';

function SearchResults() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const type = searchParams.get('type') || 'doctor';

  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({
    specialty: '',
    location: '',
    experience: '',
    fee: '',
    availability: '',
  });

  const doctors = [
    {
      id: 1,
      name: 'Dr. Sarah Johnson',
      specialty: 'Cardiologist',
      experience: '15 years',
      rating: 4.8,
      reviews: 245,
      fee: 500,
      languages: ['English', 'Hindi'],
      availability: 'Available Today',
      image: '👩‍⚕️',
    },
    {
      id: 2,
      name: 'Dr. Michael Chen',
      specialty: 'Dermatologist',
      experience: '10 years',
      rating: 4.9,
      reviews: 189,
      fee: 400,
      languages: ['English', 'Spanish'],
      availability: 'Available Tomorrow',
      image: '👨‍⚕️',
    },
    {
      id: 3,
      name: 'Dr. Priya Sharma',
      specialty: 'Pediatrician',
      experience: '12 years',
      rating: 4.7,
      reviews: 312,
      fee: 450,
      languages: ['English', 'Hindi', 'Gujarati'],
      availability: 'Available Today',
      image: '👩‍⚕️',
    },
  ];

  const labs = [
    {
      id: 1,
      name: 'PathLab Diagnostics',
      tests: 150,
      rating: 4.6,
      reviews: 523,
      location: 'Downtown',
      timing: '24/7',
    },
    {
      id: 2,
      name: 'MedTest Lab',
      tests: 200,
      rating: 4.8,
      reviews: 412,
      location: 'Uptown',
      timing: '8 AM - 10 PM',
    },
  ];

  const results = type === 'doctor' ? doctors : labs;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8">
          <button onClick={() => router.back()} className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back
          </button>
          <h1 className="text-2xl font-bold text-gray-900">
            Find {type === 'doctor' ? 'Doctors' : 'Labs'}
          </h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
        {/* Search Bar */}
        <div className="bg-white rounded-xl shadow-md p-4 mb-6">
          <div className="flex gap-4">
            <div className="flex-1">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={`Search for ${type}s...`}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <button className="bg-blue-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-blue-700 transition-all">
              Search
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Filters */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-md p-6 sticky top-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Filters</h3>
              <div className="space-y-4">
                {type === 'doctor' ? (
                  <>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Specialty</label>
                      <select
                        value={filters.specialty}
                        onChange={(e) => setFilters({ ...filters, specialty: e.target.value })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="">All</option>
                        <option value="cardiologist">Cardiologist</option>
                        <option value="dermatologist">Dermatologist</option>
                        <option value="pediatrician">Pediatrician</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Experience</label>
                      <select
                        value={filters.experience}
                        onChange={(e) => setFilters({ ...filters, experience: e.target.value })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="">Any</option>
                        <option value="5">5+ years</option>
                        <option value="10">10+ years</option>
                        <option value="15">15+ years</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Consultation Fee</label>
                      <select
                        value={filters.fee}
                        onChange={(e) => setFilters({ ...filters, fee: e.target.value })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="">Any</option>
                        <option value="300">Under ₹300</option>
                        <option value="500">Under ₹500</option>
                        <option value="1000">Under ₹1000</option>
                      </select>
                    </div>
                  </>
                ) : (
                  <>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
                      <input
                        type="text"
                        value={filters.location}
                        onChange={(e) => setFilters({ ...filters, location: e.target.value })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                        placeholder="Enter location"
                      />
                    </div>
                  </>
                )}
                <button className="w-full bg-gray-100 text-gray-700 py-2 rounded-lg font-medium hover:bg-gray-200 transition-all">
                  Reset Filters
                </button>
              </div>
            </div>
          </div>

          {/* Results */}
          <div className="lg:col-span-3">
            <div className="mb-4 text-gray-600">
              Showing {results.length} results
            </div>
            <div className="space-y-4">
              {type === 'doctor' ? (
                doctors.map((doctor) => (
                  <div key={doctor.id} className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-all">
                    <div className="flex gap-4">
                      <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center text-4xl flex-shrink-0">
                        {doctor.image}
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between items-start">
                          <div>
                            <h3 className="text-xl font-bold text-gray-900">{doctor.name}</h3>
                            <p className="text-gray-600">{doctor.specialty}</p>
                            <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
                              <span className="flex items-center gap-1">
                                ⭐ {doctor.rating} ({doctor.reviews} reviews)
                              </span>
                              <span>🎓 {doctor.experience}</span>
                            </div>
                            <div className="flex flex-wrap gap-2 mt-2">
                              {doctor.languages.map((lang, idx) => (
                                <span key={idx} className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                                  {lang}
                                </span>
                              ))}
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-2xl font-bold text-gray-900">₹{doctor.fee}</div>
                            <p className="text-sm text-gray-500">Consultation</p>
                            <span className="inline-block mt-2 px-3 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-full">
                              {doctor.availability}
                            </span>
                          </div>
                        </div>
                        <div className="flex gap-3 mt-4">
                          <button
                            onClick={() => router.push(`/patient/doctor/${doctor.id}`)}
                            className="flex-1 bg-blue-600 text-white py-2 rounded-lg font-medium hover:bg-blue-700 transition-all"
                          >
                            View Profile
                          </button>
                          <button
                            onClick={() => router.push(`/patient/booking/${doctor.id}`)}
                            className="px-6 py-2 border border-blue-600 text-blue-600 rounded-lg font-medium hover:bg-blue-50 transition-all"
                          >
                            Book Now
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                labs.map((lab) => (
                  <div key={lab.id} className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-all">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="text-xl font-bold text-gray-900">{lab.name}</h3>
                        <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
                          <span className="flex items-center gap-1">
                            ⭐ {lab.rating} ({lab.reviews} reviews)
                          </span>
                          <span>🧪 {lab.tests}+ tests</span>
                          <span>📍 {lab.location}</span>
                          <span>🕐 {lab.timing}</span>
                        </div>
                      </div>
                      <button className="bg-purple-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-purple-700 transition-all">
                        Book Test
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <SearchResults />
    </Suspense>
  );
}
