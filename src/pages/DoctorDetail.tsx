import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import Navbar from '../components/Navbar';
import { fetchDoctorSlots, requestAppointment } from '../api/index';
import type { RootState } from '../redux/rootReducer';

const DoctorDetail: React.FC = () => {
  interface Slot {
    id: number;
    doctor: number;
    date: string;
    start_time: string;
    end_time: string;
    status: string;
  }

  const { doctorId } = useParams<{ doctorId: string }>();
  const navigate = useNavigate();
  const token = useSelector((state: RootState) => state.users.token);
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedDate, setSelectedDate] = useState(() => new Date().toISOString().split('T')[0]);
  const [availableSlots, setAvailableSlots] = useState<Slot[]>([]);
  const [selectedSlot, setSelectedSlot] = useState<Slot | null>(null);

  const [currentMonth, setCurrentMonth] = useState(() => {
    const today = new Date();
    return new Date(today.getFullYear(), today.getMonth(), 1);
  });

  const formatTime = (time: string) => {
  return time.slice(0, 5); // "09:00:00" → "09:00"
};

  const [slotsLoading, setSlotsLoading] = useState(false);
  const [slotsError, setSlotsError] = useState<string | null>(null);

  console.log("token in doctor detail", token);
  console.log("doctor id", doctorId);

  useEffect(() => {
    const fetchSlots = async () => {
      if (!doctorId) return;
      setSlotsLoading(true);
      setSlotsError(null);
      try {
        const slots = await fetchDoctorSlots(parseInt(doctorId), selectedDate, token ?? undefined);
        setAvailableSlots(slots);
      } catch (error) {
        setSlotsError('Failed to load available slots');
        setAvailableSlots([]);
      } finally {
        setSlotsLoading(false);
      }
    };
    fetchSlots();
  }, [selectedDate, doctorId, token]);

  // Mock doctor data
  const doctor = {
    id: parseInt(doctorId || '1'),
    name: 'Dr. Usman Ali',
    specialization: 'Dermatologist, Laser Specialist, Cosmetologist',
    qualification: 'MBBS, FCPS (Dermatology)',
    experience: 12,
    rating: 4.8,
    reviews: 524,
    satisfaction: 98,
    consultationFee: 2000,
    payAtClinic: true,
    image: '/doctor-usman.jpg',
    verified: true,
    hospital: 'National Hospital & Medical Center',
    hospitalAddress: '123, E-Block, DHA Phase 1, Lahore, Pakistan',
    phoneNumber: '042-3572-XXXX',
    timings: 'Mon - Sat: 5:00 PM - 9:00 PM',
    waitTime: '15 mins',
    pmdc: 'PMDC Reg: 92345-P',
    about: `Dr. Usman Ali is a highly Dermatologist with over 12 years of experience in the field. He is known for his patient-centric approach and expertise in treating complex skin conditions. Dr. Usman specializes in acne scar treatment, laser hair removal, anti-aging procedures, and all aspects of medical and cosmetic dermatology. He is committed to staying updated with the latest advancements in dermatology to provide the best possible care to his patients.`,
    services: [
      'Acne Scar Treatment',
      'Laser Hair Removal',
      'Hydrafacial',
      'Botox & Fillers',
      'Skin Whitening',
      'Eczema Treatment'
    ],
    education: [
      {
        degree: 'MBBS',
        institution: 'King Edward Medical University, Lahore',
        year: '2008'
      },
      {
        degree: 'FCPS (Dermatology)',
        institution: 'College of Physicians and Surgeons Pakistan',
        year: '2012'
      }
    ],
    experience_details: [
      {
        position: 'Senior Consultant Dermatologist',
        hospital: 'National Hospital & Medical Center',
        duration: '2015 - Present'
      },
      {
        position: 'Consultant Dermatologist',
        hospital: 'Shaukat Khanum Memorial Cancer Hospital',
        duration: '2012 - 2015'
      }
    ]
  };

  const reviews = [
    {
      id: 1,
      patientName: 'Sara Khan',
      rating: 5,
      date: '2 days ago',
      comment: 'Dr. Ali was very patient and listened to all my concerns. The treatment prescribed worked effectively within a week. Highly recommended!'
    },
    {
      id: 2,
      patientName: 'Muhammad Ahmed',
      rating: 4,
      date: '1 week ago',
      comment: 'Good doctor but the wait time was a bit longer than expected. Diagnosis was spot on though.'
    },
    {
      id: 3,
      patientName: 'Ayesha Malik',
      rating: 5,
      date: '2 weeks ago',
      comment: 'Excellent experience! Dr. Usman explained everything clearly and the staff was very cooperative.'
    }
  ];

  // Calendar functions
  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const days = [];
    // Add empty cells for days before the first day of the month
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null);
    }
    // Add days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      days.push(day);
    }
    return days;
  };

  const handlePrevMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1));
  };

  const handleDateSelect = (day: number) => {
    const selectedDateObj = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
    const dateString = selectedDateObj.toISOString().split('T')[0];
    console.log('Selected date:', dateString);
    setSelectedDate(dateString);
    setSelectedSlot(''); // Reset selected slot when date changes
  };

  const handleBookAppointment = async () => {
  if (!selectedSlot || !selectedDate) return;

  try {
    const response = await requestAppointment(
      {
        doctor: doctor.id,
        date: selectedDate,
        startTime: selectedSlot.start_time, // or selectedSlot if it's string
      },
      token ?? undefined
    );

    navigate(`/payment/${doctor.id}`, {
      state: {
        doctor,
        selectedDate,
        selectedSlot,
        appointment: response, // 👈 important
      },
    });
  } catch (error: any) {
    console.error(error);
    alert(error.message || 'Failed to book appointment');
  }
};


  const renderStars = (rating: number) => {
    return (
      <div className="flex">
        {[1, 2, 3, 4, 5].map((star) => (
          <span key={star} className={star <= rating ? 'text-yellow-500' : 'text-gray-300'}>
            ⭐
          </span>
        ))}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {/* Breadcrumb */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center text-sm text-gray-600">
            <a href="/" className="hover:text-blue-600">Home</a>
            <span className="mx-2">›</span>
            <a href="/specializations" className="hover:text-blue-600">Dermatologists</a>
            <span className="mx-2">›</span>
            <span className="text-gray-900 font-medium">{doctor.name}</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Doctor Info */}
          <div className="lg:col-span-2">
            {/* Doctor Profile Card */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
              <div className="flex gap-6">
                <div className="flex-shrink-0">
                  <div className="w-32 h-32 bg-gradient-to-br from-blue-400 to-blue-600 rounded-lg flex items-center justify-center text-white text-4xl font-bold relative">
                    {doctor.name.split(' ')[1][0]}
                    {doctor.verified && (
                      <div className="absolute -bottom-2 -right-2 bg-blue-600 rounded-full p-2">
                        <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                    )}
                  </div>
                </div>
                <div className="flex-1">
                  <h1 className="text-2xl font-bold text-gray-900 mb-2">{doctor.name}</h1>
                  <p className="text-blue-600 font-medium mb-2">{doctor.specialization}</p>
                  <p className="text-gray-600 mb-3">{doctor.qualification}</p>
                  <div className="flex flex-wrap gap-4 text-sm">
                    <div className="flex items-center gap-1">
                      <span className="text-yellow-500">⭐</span>
                      <span className="font-semibold">{doctor.rating}</span>
                      <span className="text-gray-600">({doctor.reviews} reviews)</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <span>👍</span>
                      <span className="font-medium">{doctor.satisfaction}% Satisfaction</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <span>🕐</span>
                      <span className="font-medium">{doctor.experience} Years Exp.</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Tabs */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 mb-6">
              <div className="border-b border-gray-200">
                <div className="flex">
                  <button
                    onClick={() => setActiveTab('overview')}
                    className={`px-6 py-3 font-medium ${activeTab === 'overview'
                        ? 'text-blue-600 border-b-2 border-blue-600'
                        : 'text-gray-600 hover:text-gray-900'
                      }`}
                  >
                    Overview
                  </button>
                  <button
                    onClick={() => setActiveTab('experience')}
                    className={`px-6 py-3 font-medium ${activeTab === 'experience'
                        ? 'text-blue-600 border-b-2 border-blue-600'
                        : 'text-gray-600 hover:text-gray-900'
                      }`}
                  >
                    Experience
                  </button>
                  <button
                    onClick={() => setActiveTab('reviews')}
                    className={`px-6 py-3 font-medium ${activeTab === 'reviews'
                        ? 'text-blue-600 border-b-2 border-blue-600'
                        : 'text-gray-600 hover:text-gray-900'
                      }`}
                  >
                    Reviews
                  </button>
                  
                  
                </div>
              </div>

              <div className="p-6">
                {/* Overview Tab */}
                {activeTab === 'overview' && (
                  <div>
                    <h3 className="text-xl font-bold mb-4">About Dr. {doctor.name.split(' ')[1]}</h3>
                    <p className="text-gray-700 mb-6 leading-relaxed">{doctor.about}</p>

                    <h4 className="font-bold text-lg mb-3">Services & Treatments</h4>
                    <div className="grid grid-cols-2 gap-3 mb-6">
                      {doctor.services.map((service, index) => (
                        <div key={index} className="flex items-center gap-2 bg-gray-50 px-4 py-2 rounded-lg">
                          <span className="text-blue-600">✓</span>
                          <span className="text-gray-700">{service}</span>
                        </div>
                      ))}
                    </div>

                    <h4 className="font-bold text-lg mb-3">Education</h4>
                    <div className="space-y-3">
                      {doctor.education.map((edu, index) => (
                        <div key={index} className="flex gap-3">
                          <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                            🎓
                          </div>
                          <div>
                            <p className="font-semibold">{edu.degree}</p>
                            <p className="text-sm text-gray-600">{edu.institution}</p>
                            <p className="text-sm text-gray-500">{edu.year}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Experience Tab */}
                {activeTab === 'experience' && (
                  <div>
                    <h3 className="text-xl font-bold mb-4">Professional Experience</h3>
                    <div className="space-y-4">
                      {doctor.experience_details.map((exp, index) => (
                        <div key={index} className="border-l-4 border-blue-600 pl-4 py-2">
                          <h4 className="font-bold text-gray-900">{exp.position}</h4>
                          <p className="text-gray-700">{exp.hospital}</p>
                          <p className="text-sm text-gray-500">{exp.duration}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Reviews Tab */}
                {activeTab === 'reviews' && (
                  <div>
                    <div className="flex justify-between items-center mb-6">
                      <h3 className="text-xl font-bold">Patient Reviews</h3>
                      <button className="text-blue-600 hover:text-blue-700 font-medium">
                        View All
                      </button>
                    </div>
                    <div className="space-y-4">
                      {reviews.map((review) => (
                        <div key={review.id} className="border-b border-gray-200 pb-4 last:border-0">
                          <div className="flex justify-between items-start mb-2">
                            <div>
                              <div className="flex items-center gap-2 mb-1">
                                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center font-bold text-blue-600">
                                  {review.patientName.split(' ')[0][0]}
                                  {review.patientName.split(' ')[1]?.[0]}
                                </div>
                                <div>
                                  <p className="font-semibold">{review.patientName}</p>
                                  <p className="text-xs text-gray-500">{review.date}</p>
                                </div>
                              </div>
                            </div>
                            {renderStars(review.rating)}
                          </div>
                          <p className="text-gray-700">{review.comment}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                
              </div>
            </div>
          </div>

          {/* Right Column - Booking Widget */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 sticky top-4">
              <div className="text-center mb-6 pb-6 border-b">
                <p className="text-sm text-gray-600 mb-1">Consultation Fee</p>
                <p className="text-3xl font-bold text-gray-900">PKR {doctor.consultationFee.toLocaleString()}</p>
                {doctor.payAtClinic && (
                  <p className="text-sm text-green-600 mt-2 bg-green-50 px-3 py-1 rounded inline-block">
                    Pay at Clinic
                  </p>
                )}
              </div>

              <div className="mb-6">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-bold flex items-center gap-2">
                    📅 Select Date
                  </h4>
                  <div className="flex gap-1">
                    <button onClick={handlePrevMonth} className="p-1 hover:bg-gray-100 rounded">
                      ←
                    </button>
                    <button onClick={handleNextMonth} className="p-1 hover:bg-gray-100 rounded">
                      →
                    </button>
                  </div>
                </div>
                <div className="text-center mb-4">
                  <p className="font-semibold">{currentMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</p>
                </div>
                <div className="grid grid-cols-7 gap-2 text-center text-sm mb-2">
                  <div className="text-gray-600">S</div>
                  <div className="text-gray-600">M</div>
                  <div className="text-gray-600">T</div>
                  <div className="text-gray-600">W</div>
                  <div className="text-gray-600">T</div>
                  <div className="text-gray-600">F</div>
                  <div className="text-gray-600">S</div>
                </div>
                <div className="grid grid-cols-7 gap-2 text-center text-sm">
                  {getDaysInMonth(currentMonth).map((day, index) => (
                    <button
                      key={index}
                      onClick={() => day && handleDateSelect(day)}
                      disabled={!day}
                      className={`p-2 rounded-lg ${day && selectedDate === new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day).toISOString().split('T')[0]
                          ? 'bg-blue-600 text-white font-bold'
                          : day
                            ? 'hover:bg-gray-100'
                            : 'text-gray-400'
                        }`}
                    >
                      {day || ''}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mb-6">
                <h4 className="font-bold mb-3 flex items-center gap-2">
                  🕐 Available Slots
                </h4>
                <div className="mb-2 text-sm text-gray-600">
                  <span className="font-medium">{new Date(selectedDate).toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}</span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {slotsLoading ? (
                    <div className="col-span-3 text-center text-gray-500 py-4">
                      Loading slots...
                    </div>
                  ) : slotsError ? (
                    <div className="col-span-3 text-center text-red-500 py-4">
                      {slotsError}
                    </div>
                  ) : availableSlots?.length > 0 ? availableSlots.map((slot) => (
                    <button
                      key={slot.id}
                      onClick={() => setSelectedSlot(slot)}
                      className={`py-2 rounded-lg text-sm font-medium ${selectedSlot?.id === slot.id
                          ? 'bg-blue-600 text-white'
                          : 'bg-gray-50 hover:bg-gray-100 text-gray-700'
                        }`}
                    >
                      {formatTime(slot.start_time)} - {formatTime(slot.end_time)}
                    </button>
                  ))
                    : (
                      <div className="col-span-3 text-center text-gray-500 py-4">
                        No available slots for this date
                      </div>
                    )}
                </div>
              </div>

              <button
                onClick={handleBookAppointment}
                disabled={!selectedSlot}
                className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white py-3 rounded-lg font-bold text-lg transition-colors flex items-center justify-center gap-2"
              >
                Book Appointment →
              </button>

              <div className="mt-4 text-xs text-gray-500 text-center">
                <p>No booking fee • Cancel anytime</p>
              </div>

              <div className="mt-6 pt-6 border-t space-y-3">
                <div className="flex items-center gap-2 text-sm">
                  <span className="text-blue-600">✓</span>
                  <span>PMDC Verified Doctor</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <span className="text-blue-600">✓</span>
                  <span>Wait time under {doctor.waitTime}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <span className="text-blue-600">✓</span>
                  <span>Secure & Private Booking</span>
                </div>
              </div>

              <div className="mt-6 bg-blue-50 rounded-lg p-4">
                <div className="flex items-start gap-2">
                  <span className="text-xl">💬</span>
                  <div>
                    <h5 className="font-semibold text-sm mb-1">Need help with booking?</h5>
                    <p className="text-xs text-gray-600 mb-2">Chat with Support</p>
                    <button className="text-blue-600 text-sm font-medium hover:text-blue-700">
                      Chat with Support
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DoctorDetail;
