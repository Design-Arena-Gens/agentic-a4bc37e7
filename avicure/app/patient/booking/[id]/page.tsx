'use client';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function BookingPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const [step, setStep] = useState<'slots' | 'payment'>('slots');
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedSlot, setSelectedSlot] = useState('');

  const doctor = {
    id: params.id,
    name: 'Dr. Sarah Johnson',
    specialty: 'Cardiologist',
    fee: 500,
    image: '👩‍⚕️',
  };

  const dates = [
    { date: '2025-11-16', day: 'Tomorrow', available: true },
    { date: '2025-11-17', day: 'Monday', available: true },
    { date: '2025-11-18', day: 'Tuesday', available: true },
    { date: '2025-11-19', day: 'Wednesday', available: false },
    { date: '2025-11-20', day: 'Thursday', available: true },
  ];

  const timeSlots = [
    '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM',
    '11:00 AM', '11:30 AM', '02:00 PM', '02:30 PM',
    '03:00 PM', '03:30 PM', '04:00 PM', '04:30 PM',
  ];

  const handleContinue = () => {
    if (step === 'slots' && selectedDate && selectedSlot) {
      setStep('payment');
    }
  };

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
          <h1 className="text-2xl font-bold text-gray-900">Book Appointment</h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {step === 'slots' ? (
              <div className="space-y-6">
                {/* Doctor Info */}
                <div className="bg-white rounded-xl shadow-md p-6">
                  <div className="flex gap-4">
                    <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center text-3xl flex-shrink-0">
                      {doctor.image}
                    </div>
                    <div>
                      <h2 className="text-xl font-bold text-gray-900">{doctor.name}</h2>
                      <p className="text-gray-600">{doctor.specialty}</p>
                      <p className="text-blue-600 font-medium mt-1">₹{doctor.fee} consultation</p>
                    </div>
                  </div>
                </div>

                {/* Date Selection */}
                <div className="bg-white rounded-xl shadow-md p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-4">Select Date</h3>
                  <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                    {dates.map((dateObj) => (
                      <button
                        key={dateObj.date}
                        onClick={() => dateObj.available && setSelectedDate(dateObj.date)}
                        disabled={!dateObj.available}
                        className={`p-4 rounded-lg border-2 transition-all ${
                          selectedDate === dateObj.date
                            ? 'border-blue-600 bg-blue-50'
                            : dateObj.available
                            ? 'border-gray-200 hover:border-blue-300'
                            : 'border-gray-200 bg-gray-50 opacity-50 cursor-not-allowed'
                        }`}
                      >
                        <div className="font-medium text-gray-900">{dateObj.day}</div>
                        <div className="text-sm text-gray-600 mt-1">
                          {new Date(dateObj.date).getDate()}/{new Date(dateObj.date).getMonth() + 1}
                        </div>
                        {!dateObj.available && (
                          <div className="text-xs text-red-500 mt-1">Full</div>
                        )}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Time Slots */}
                {selectedDate && (
                  <div className="bg-white rounded-xl shadow-md p-6">
                    <h3 className="text-lg font-bold text-gray-900 mb-4">Select Time Slot</h3>
                    <div className="grid grid-cols-3 md:grid-cols-4 gap-3">
                      {timeSlots.map((slot) => (
                        <button
                          key={slot}
                          onClick={() => setSelectedSlot(slot)}
                          className={`p-3 rounded-lg border-2 transition-all ${
                            selectedSlot === slot
                              ? 'border-blue-600 bg-blue-50 text-blue-600 font-medium'
                              : 'border-gray-200 hover:border-blue-300 text-gray-700'
                          }`}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="bg-white rounded-xl shadow-md p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-6">Payment</h3>

                <div className="space-y-4">
                  <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-gray-700">Appointment on</span>
                      <span className="font-medium text-gray-900">
                        {selectedDate} at {selectedSlot}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-700">Consultation Fee</span>
                      <span className="font-bold text-xl text-gray-900">₹{doctor.fee}</span>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-medium text-gray-900 mb-3">Select Payment Method</h4>
                    <div className="space-y-3">
                      <button className="w-full p-4 border-2 border-gray-200 rounded-lg hover:border-blue-500 transition-all text-left flex items-center gap-3">
                        <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center text-2xl">
                          💳
                        </div>
                        <div>
                          <div className="font-medium text-gray-900">Credit / Debit Card</div>
                          <div className="text-sm text-gray-500">Visa, Mastercard, Amex</div>
                        </div>
                      </button>

                      <button className="w-full p-4 border-2 border-gray-200 rounded-lg hover:border-blue-500 transition-all text-left flex items-center gap-3">
                        <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-2xl">
                          🏦
                        </div>
                        <div>
                          <div className="font-medium text-gray-900">UPI</div>
                          <div className="text-sm text-gray-500">PhonePe, GPay, Paytm</div>
                        </div>
                      </button>

                      <button className="w-full p-4 border-2 border-gray-200 rounded-lg hover:border-blue-500 transition-all text-left flex items-center gap-3">
                        <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center text-2xl">
                          💰
                        </div>
                        <div>
                          <div className="font-medium text-gray-900">Net Banking</div>
                          <div className="text-sm text-gray-500">All major banks</div>
                        </div>
                      </button>

                      <button className="w-full p-4 border-2 border-gray-200 rounded-lg hover:border-blue-500 transition-all text-left flex items-center gap-3">
                        <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center text-2xl">
                          📱
                        </div>
                        <div>
                          <div className="font-medium text-gray-900">Wallet</div>
                          <div className="text-sm text-gray-500">Paytm, Mobikwik, etc.</div>
                        </div>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Summary Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-md p-6 sticky top-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Booking Summary</h3>

              <div className="space-y-4">
                <div className="flex items-center gap-3 pb-4 border-b border-gray-200">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-2xl">
                    {doctor.image}
                  </div>
                  <div>
                    <div className="font-medium text-gray-900">{doctor.name}</div>
                    <div className="text-sm text-gray-600">{doctor.specialty}</div>
                  </div>
                </div>

                {selectedDate && (
                  <div className="pb-4 border-b border-gray-200">
                    <div className="flex items-center gap-2 text-gray-700 mb-2">
                      <span>📅</span>
                      <span>{selectedDate}</span>
                    </div>
                    {selectedSlot && (
                      <div className="flex items-center gap-2 text-gray-700">
                        <span>🕐</span>
                        <span>{selectedSlot}</span>
                      </div>
                    )}
                  </div>
                )}

                <div className="pb-4 border-b border-gray-200">
                  <div className="flex justify-between text-gray-700 mb-2">
                    <span>Consultation Fee</span>
                    <span>₹{doctor.fee}</span>
                  </div>
                  <div className="flex justify-between text-gray-700 mb-2">
                    <span>Platform Fee</span>
                    <span>₹50</span>
                  </div>
                  <div className="flex justify-between text-gray-700">
                    <span>Taxes</span>
                    <span>₹27</span>
                  </div>
                </div>

                <div className="flex justify-between text-lg font-bold text-gray-900">
                  <span>Total Amount</span>
                  <span>₹{doctor.fee + 50 + 27}</span>
                </div>

                {step === 'slots' ? (
                  <button
                    onClick={handleContinue}
                    disabled={!selectedDate || !selectedSlot}
                    className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-all"
                  >
                    Continue to Payment
                  </button>
                ) : (
                  <button
                    onClick={() => router.push('/patient/booking/confirmation')}
                    className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition-all"
                  >
                    Pay ₹{doctor.fee + 50 + 27}
                  </button>
                )}

                {step === 'payment' && (
                  <button
                    onClick={() => setStep('slots')}
                    className="w-full border border-gray-300 text-gray-700 py-3 rounded-lg font-medium hover:bg-gray-50 transition-all"
                  >
                    Back to Slots
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
