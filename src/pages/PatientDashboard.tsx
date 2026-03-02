import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';

const PatientDashboard: React.FC = () => {
  const navigate = useNavigate();
  
  const [searchQuery, setSearchQuery] = useState('');
  const [location, setLocation] = useState('Lahore, Pakistan');

  const specializations = [
    {
      id: 'dermatologist',
      name: 'Dermatologist',
      subtitle: 'Skin Specialist',
      icon: '🩺',
      color: 'bg-blue-100',
      image: '/dermatologist.jpg'
    },
    {
      id: 'dentist',
      name: 'Dentist',
      subtitle: 'Teeth Care',
      icon: '🦷',
      color: 'bg-teal-100',
      image: '/dentist.jpg'
    },
    {
      id: 'cardiologist',
      name: 'Cardiologist',
      subtitle: 'Heart Specialist',
      icon: '❤️',
      color: 'bg-red-100',
      image: '/cardiologist.jpg'
    },
    {
      id: 'gynecologist',
      name: 'Gynecologist',
      subtitle: "Women's Health",
      icon: '👩‍⚕️',
      color: 'bg-pink-100',
      image: '/gynecologist.jpg'
    },
    {
      id: 'orthopedic',
      name: 'Orthopedic',
      subtitle: 'Bone Specialist',
      icon: '🦴',
      color: 'bg-gray-100',
      image: '/orthopedic.jpg'
    },
    {
      id: 'pediatrician',
      name: 'Pediatrician',
      subtitle: 'Child Specialist',
      icon: '👶',
      color: 'bg-yellow-100',
      image: '/pediatrician.jpg'
    },
    {
      id: 'neurologist',
      name: 'Neurologist',
      subtitle: 'Brain & Nerve',
      icon: '🧠',
      color: 'bg-purple-100',
      image: '/neurologist.jpg'
    },
    {
      id: 'psychiatrist',
      name: 'Psychiatrist',
      subtitle: 'Mental Health',
      icon: '🧘',
      color: 'bg-indigo-100',
      image: '/psychiatrist.jpg'
    }
  ];

  const quickActions = [
    { name: 'Book Appointment', icon: '📅', color: 'bg-blue-50' },
    { name: 'Video Consult', icon: '🎥', color: 'bg-green-50' },
    { name: 'Lab Tests', icon: '🧪', color: 'bg-purple-50' },
    { name: 'Medicines', icon: '💊', color: 'bg-orange-50' }
  ];

  const topDoctors = [
    {
      id: 1,
      name: 'Dr. Ali Khan',
      specialization: 'Cardiologist',
      qualification: 'MBBS, FCPS (Cardiology)',
      rating: 4.9,
      reviews: 124,
      nextAvailable: 'Today, 4:00 PM',
      image: '/doctor1.jpg',
      verified: true
    },
    {
      id: 2,
      name: 'Dr. Sara Ahmed',
      specialization: 'Dermatologist',
      qualification: 'MBBS, MD (Dermatology)',
      rating: 4.8,
      reviews: 98,
      nextAvailable: 'Tomorrow, 10:00 AM',
      image: '/doctor2.jpg',
      verified: true
    },
    {
      id: 3,
      name: 'Dr. Bilal Saeed',
      specialization: 'General Physician',
      qualification: 'MBBS, FCPS (Medicine)',
      rating: 4.7,
      reviews: 203,
      nextAvailable: 'Today, 6:30 PM',
      image: '/doctor3.jpg',
      verified: true
    }
  ];

  const handleSearch = () => {
    if (searchQuery) {
      navigate(`/search?q=${searchQuery}&location=${location}`);
    }
  };

  const handleSpecializationClick = (specializationId: string) => {
    navigate(`/specializations/${specializationId}`);
  };

  const handleDoctorClick = (doctorId: number) => {
    navigate(`/doctor/${doctorId}`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-slate-700 to-slate-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Find and book the best doctors near you
            </h1>
            <p className="text-lg text-gray-300 mb-8">
              Search for doctors, clinics, hospitals, and specialized care instantly.
            </p>
            
            {/* Search Bar */}
            <div className="flex flex-col md:flex-row gap-4 justify-center items-center max-w-3xl mx-auto">
              <div className="relative flex-1 w-full">
                <input
                  type="text"
                  placeholder="Search doctors, clinics, specialties"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full px-4 py-3 pl-10 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <svg className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <div className="relative w-full md:w-auto">
                <input
                  type="text"
                  placeholder="Location"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full px-4 py-3 pl-10 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <svg className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <button
                onClick={handleSearch}
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-medium transition-colors w-full md:w-auto"
              >
                Search
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Quick Actions */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Quick Actions</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {quickActions.map((action, index) => (
              <div
                key={index}
                className={`${action.color} p-6 rounded-xl cursor-pointer hover:shadow-lg transition-shadow text-center`}
              >
                <div className="text-4xl mb-2">{action.icon}</div>
                <h3 className="font-semibold text-gray-900">{action.name}</h3>
              </div>
            ))}
          </div>
        </div>

        {/* Browse by Specialization */}
        <div className="mb-12">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Browse by Specialization</h2>
            <button className="text-blue-600 hover:text-blue-700 font-medium">
              View All →
            </button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {specializations.map((spec) => (
              <div
                key={spec.id}
                onClick={() => handleSpecializationClick(spec.id)}
                className="bg-white rounded-xl p-6 cursor-pointer hover:shadow-xl transition-all duration-300 border border-gray-100"
              >
                <div className={`${spec.color} w-16 h-16 rounded-lg flex items-center justify-center text-3xl mb-4`}>
                  {spec.icon}
                </div>
                <h3 className="font-bold text-gray-900 mb-1">{spec.name}</h3>
                <p className="text-sm text-gray-600">{spec.subtitle}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Top Rated Doctors */}
        <div>
          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Top Rated Doctors</h2>
              <p className="text-gray-600 mt-1">Highly recommended by patients like you</p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {topDoctors.map((doctor) => (
              <div
                key={doctor.id}
                className="bg-white rounded-xl p-6 cursor-pointer hover:shadow-xl transition-shadow border border-gray-100"
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className="relative">
                    <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center text-white text-xl font-bold">
                      {doctor.name.split(' ')[1][0]}
                    </div>
                    {doctor.verified && (
                      <div className="absolute -bottom-1 -right-1 bg-blue-600 rounded-full p-1">
                        <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                    )}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-gray-900">{doctor.name}</h3>
                    <p className="text-sm text-blue-600">{doctor.specialization}</p>
                    <p className="text-xs text-gray-600 mt-1">{doctor.qualification}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 mb-3">
                  <div className="flex items-center">
                    <span className="text-yellow-500">⭐</span>
                    <span className="font-semibold ml-1">{doctor.rating}</span>
                  </div>
                  <span className="text-gray-600 text-sm">({doctor.reviews} reviews)</span>
                </div>
                <div className="text-sm text-gray-600 mb-4">
                  <span className="font-medium">Next Available:</span> {doctor.nextAvailable}
                </div>
                <button
                  onClick={() => handleDoctorClick(doctor.id)}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg font-medium transition-colors"
                >
                  Book Now
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="font-bold text-xl mb-4 flex items-center gap-2">
                <span className="text-blue-600">⚕️</span> VitalWare
              </h3>
              <p className="text-gray-600 text-sm">
                Connecting patients with the best healthcare professionals. Book appointments, video consults, and more.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">SERVICES</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="#" className="hover:text-blue-600">Find Doctors</a></li>
                <li><a href="#" className="hover:text-blue-600">Video Consultations</a></li>
                <li><a href="#" className="hover:text-blue-600">Lab Tests</a></li>
                <li><a href="#" className="hover:text-blue-600">Health Blog</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">COMPANY</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="#" className="hover:text-blue-600">About Us</a></li>
                <li><a href="#" className="hover:text-blue-600">Contact</a></li>
                <li><a href="#" className="hover:text-blue-600">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-blue-600">Terms of Service</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">FOR DOCTORS</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="#" className="hover:text-blue-600">Join as a Doctor</a></li>
                <li><a href="#" className="hover:text-blue-600">Doctor Dashboard</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-200 mt-8 pt-8 text-center text-sm text-gray-600">
            © 2024 VitalWare. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default PatientDashboard;
