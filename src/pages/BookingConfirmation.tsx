import React from 'react';
import { useNavigate, useParams, useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar';

const BookingConfirmation: React.FC = () => {
  const { doctorId } = useParams<{ doctorId: string }>();
  console.log
  const location = useLocation();
  const navigate = useNavigate();

  // const { doctor, selectedDate, selectedSlot, paymentMethod, totalAmount } = location.state || {};

  // Generate a random booking ID
  const bookingId = `BK${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
  const meetingLink = `https://meet.vitalwarecom/${bookingId}`;

  // if (!doctor) {
  //   return (
  //     <div className="min-h-screen bg-gray-50 flex items-center justify-center">
  //       <div className="text-center">
  //         <h2 className="text-2xl font-bold mb-4">No booking information found</h2>
  //         <button
  //           onClick={() => navigate('/')}
  //           className="text-blue-600 hover:text-blue-700"
  //         >
  //           Return to Home
  //         </button>
  //       </div>
  //     </div>
  //   );
  // }

  const handleDownloadReceipt = () => {
    alert('Receipt download functionality would be implemented here');
  };

  const handleAddToCalendar = () => {
    alert('Add to calendar functionality would be implemented here');
  };

  const copyMeetingLink = () => {
    navigator.clipboard.writeText(meetingLink);
    alert('Meeting link copied to clipboard!');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Success Animation */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-24 h-24 bg-green-100 rounded-full mb-4">
            <svg className="w-12 h-12 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Booking Confirmed!
          </h1>
          <p className="text-gray-600">
            Your appointment has been successfully booked
          </p>
        </div>

        {/* Confirmation Card */}
        <div className="bg-white rounded-lg shadow-lg border border-gray-200 overflow-hidden mb-6">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-6">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-blue-100 text-sm mb-1">Booking ID</p>
                <p className="text-2xl font-bold">{bookingId}</p>
              </div>
              <div className="bg-white/20 px-4 py-2 rounded-lg">
                <p className="text-sm">Status</p>
                <p className="font-bold">Confirmed</p>
              </div>
            </div>
          </div>

          {/* Doctor Info */}
          <div className="p-6 border-b">
            <h2 className="font-bold text-lg mb-4">Appointment Details</h2>
            <div className="flex gap-4">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-400 to-blue-600 rounded-lg flex items-center justify-center text-white text-2xl font-bold flex-shrink-0">
                { 'D'}
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-xl mb-1">{ 'Dr. John Doe'}</h3>
                <p className="text-blue-600 font-medium mb-2">
                  {'General Practitioner'}
                </p>
                <p className="text-sm text-gray-600">{'MBBS, MD'}</p>
                <div className="flex items-center gap-2 mt-2">
                  <span className="text-yellow-500">⭐</span>
                  <span className="font-semibold">{ 5}</span>
                  <span className="text-sm text-gray-600">({5} reviews)</span>
                </div>
              </div>
            </div>
          </div>

          {/* Appointment Details Grid */}
          <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6 border-b">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <span className="text-xl">📅</span>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Date & Time</p>
                <p className="font-bold">Monday, 12 August 2024</p>
                <p className="text-gray-700">{ '04:30 PM'}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <span className="text-xl">📍</span>
              </div>
              
            </div>

            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <span className="text-xl">💰</span>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Payment</p>
                <p className="font-bold">PKR { '2,100'}</p>
                
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <span className="text-xl">📞</span>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Contact</p>
                <p className="font-bold">{ '042-3572-XXXX'}</p>
                <p className="text-sm text-gray-600">Hospital Phone</p>
              </div>
            </div>
          </div>

          {/* Meeting Link Section */}
          <div className="p-6 bg-gradient-to-br from-blue-50 to-purple-50 border-b">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
                <span className="text-xl text-white">🎥</span>
              </div>
              <div className="flex-1">
                <p className="font-bold text-lg mb-1">Video Consultation Link</p>
                <p className="text-sm text-gray-600 mb-3">
                  Join your appointment using this secure video link. The link will be active 10 minutes before your appointment.
                </p>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={meetingLink}
                    readOnly
                    className="flex-1 px-4 py-2 bg-white border border-gray-300 rounded-lg text-sm"
                  />
                  <button
                    onClick={copyMeetingLink}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium text-sm"
                  >
                    Copy Link
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Important Instructions */}
          <div className="p-6">
            <h3 className="font-bold mb-3 flex items-center gap-2">
              <span>ℹ️</span>
              Important Instructions
            </h3>
            <ul className="space-y-2 text-sm text-gray-700">
              <li className="flex items-start gap-2">
                <span className="text-blue-600 mt-0.5">•</span>
                <span>Please arrive 10 minutes before your scheduled appointment time.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600 mt-0.5">•</span>
                <span>Bring your CNIC/ID card and any previous medical records if available.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600 mt-0.5">•</span>
                <span>If you need to reschedule or cancel, please do so at least 2 hours before the appointment.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600 mt-0.5">•</span>
                <span>A confirmation SMS and email has been sent to your registered contact details.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600 mt-0.5">•</span>
                <span>For video consultation, ensure you have a stable internet connection and a quiet environment.</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <button
            onClick={handleDownloadReceipt}
            className="flex items-center justify-center gap-2 px-6 py-3 bg-white border-2 border-gray-300 rounded-lg hover:border-blue-600 hover:bg-blue-50 transition-all font-medium"
          >
            <span className="text-xl">📄</span>
            <span>Download Receipt</span>
          </button>
          <button
            onClick={handleAddToCalendar}
            className="flex items-center justify-center gap-2 px-6 py-3 bg-white border-2 border-gray-300 rounded-lg hover:border-blue-600 hover:bg-blue-50 transition-all font-medium"
          >
            <span className="text-xl">📅</span>
            <span>Add to Calendar</span>
          </button>
          <button
            onClick={() => navigate('/appointments')}
            className="flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all font-medium"
          >
            <span>View My Appointments</span>
          </button>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="font-bold mb-4">What would you like to do next?</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button
              onClick={() => navigate('/')}
              className="flex items-center gap-3 p-4 border-2 border-gray-200 rounded-lg hover:border-blue-600 hover:bg-blue-50 transition-all text-left"
            >
              <span className="text-3xl">🏠</span>
              <div>
                <p className="font-semibold">Return Home</p>
                <p className="text-sm text-gray-600">Browse more doctors</p>
              </div>
            </button>
            <button
              onClick={() => navigate(`/doctor/${doctorId}`)}
              className="flex items-center gap-3 p-4 border-2 border-gray-200 rounded-lg hover:border-blue-600 hover:bg-blue-50 transition-all text-left"
            >
              <span className="text-3xl">📅</span>
              <div>
                <p className="font-semibold">Book Another</p>
                <p className="text-sm text-gray-600">Schedule another visit</p>
              </div>
            </button>
            <button
              className="flex items-center gap-3 p-4 border-2 border-gray-200 rounded-lg hover:border-blue-600 hover:bg-blue-50 transition-all text-left"
            >
              <span className="text-3xl">💬</span>
              <div>
                <p className="font-semibold">Contact Support</p>
                <p className="text-sm text-gray-600">Need help?</p>
              </div>
            </button>
          </div>
        </div>

        {/* Success Message */}
        <div className="mt-8 text-center">
          <div className="inline-flex items-center gap-2 bg-green-50 text-green-700 px-6 py-3 rounded-full">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span className="font-medium">Confirmation email sent to your inbox</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingConfirmation;
