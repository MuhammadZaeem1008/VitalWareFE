import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { fetchDoctorsBySpecialization } from '../api/index';

interface Doctor {
  id: number;
  name: string;
  specialization: string;
  qualification: string;
  experience: number;
  rating: number;
  reviews: number;
  satisfaction: number;
  hospital: string;
  hospitalAddress: string;
  availableToday: boolean;
  nextSlot: string;
  consultationFee: number;
  videoConsult: boolean;
  pmdc: string;
  waitTime: string;
  image: string;
  verified: boolean;
  topRated: boolean;
  description: string;
}

const SpecializationDoctors: React.FC = () => {
  const { specializationId } = useParams<{ specializationId: string }>();

  const navigate = useNavigate();
  const [selectedLocation, setSelectedLocation] = useState('Lahore');
  const [selectedGender, setSelectedGender] = useState('all');
  const [selectedExperience, setSelectedExperience] = useState('all');
  const [consultationFeeRange, setConsultationFeeRange] = useState([0, 5000]);
  const [availableToday, setAvailableToday] = useState(false);
  const [videoConsultAvailable, setVideoConsultAvailable] = useState(false);
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const specializationNames: { [key: string]: string } = {
    dermatologist: 'Dermatologist',
    dentist: 'Dentist',
    cardiologist: 'Cardiologist',
    gynecologist: 'Gynecologist',
    orthopedic: 'Orthopedic Surgeon',
    pediatrician: 'Pediatrician',
    neurologist: 'Neurologist',
    psychiatrist: 'Psychiatrist'
  };

  useEffect(() => {
    const fetchDoctors = async () => {
      if (!specializationId) return;
      const specializationName = specializationNames[specializationId] || specializationId;
      try {
        setLoading(true);
        const data = await fetchDoctorsBySpecialization(specializationName);
        setDoctors(data);
        setError(null);
      } catch (err) {
        setError('Failed to load doctors');
      } finally {
        setLoading(false);
      }
    };
    fetchDoctors();
  }, [specializationId]);

  const handleDoctorClick = (doctorId: number) => {
    navigate(`/doctor/${doctorId}`);
  };

  const handleReset = () => {
    setSelectedLocation('Lahore');
    setSelectedGender('all');
    setSelectedExperience('all');
    setConsultationFeeRange([0, 5000]);
    setAvailableToday(false);
    setVideoConsultAvailable(false);
  };
  console.log("name", doctors)

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      {/* Breadcrumb */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center text-sm text-gray-600">
            <a href="/" className="hover:text-blue-600">Home</a>
            <span className="mx-2">›</span>
            <a href="/specializations" className="hover:text-blue-600">Specializations</a>
            <span className="mx-2">›</span>
            <span className="text-gray-900 font-medium">
              {specializationNames[specializationId || 'cardiologist']}
            </span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-8">
          {/* Filters Sidebar */}
          <div className="w-64 flex-shrink-0">
            <div className="bg-white rounded-lg shadow-sm p-6 sticky top-4">
              <div className="flex justify-between items-center mb-6">
                <h3 className="font-bold text-lg">Filters</h3>
                <button
                  onClick={handleReset}
                  className="text-blue-600 text-sm hover:text-blue-700"
                >
                  Reset
                </button>
              </div>

              {/* Availability */}
              <div className="mb-6">
                <h4 className="font-semibold mb-3">Availability</h4>
                <div className="space-y-2">
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={availableToday}
                      onChange={(e) => setAvailableToday(e.target.checked)}
                      className="w-4 h-4 text-blue-600 rounded"
                    />
                    <span className="ml-2 text-sm">Available Today</span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      className="w-4 h-4 text-blue-600 rounded"
                    />
                    <span className="ml-2 text-sm">Available Tomorrow</span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={videoConsultAvailable}
                      onChange={(e) => setVideoConsultAvailable(e.target.checked)}
                      className="w-4 h-4 text-blue-600 rounded"
                    />
                    <span className="ml-2 text-sm">Video Consultation</span>
                  </label>
                </div>
              </div>

              {/* Gender */}
              <div className="mb-6">
                <h4 className="font-semibold mb-3">Gender</h4>
                <div className="space-y-2">
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="gender"
                      checked={selectedGender === 'all'}
                      onChange={() => setSelectedGender('all')}
                      className="w-4 h-4 text-blue-600"
                    />
                    <span className="ml-2 text-sm">All</span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="gender"
                      checked={selectedGender === 'male'}
                      onChange={() => setSelectedGender('male')}
                      className="w-4 h-4 text-blue-600"
                    />
                    <span className="ml-2 text-sm">Male Doctor</span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="gender"
                      checked={selectedGender === 'female'}
                      onChange={() => setSelectedGender('female')}
                      className="w-4 h-4 text-blue-600"
                    />
                    <span className="ml-2 text-sm">Female Doctor</span>
                  </label>
                </div>
              </div>

              {/* Consultation Fee */}
              <div className="mb-6">
                <h4 className="font-semibold mb-3">Consultation Fee</h4>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>Rs {consultationFeeRange[0]}</span>
                    <span>Rs {consultationFeeRange[1]}+</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="5000"
                    step="500"
                    value={consultationFeeRange[1]}
                    onChange={(e) => setConsultationFeeRange([0, parseInt(e.target.value)])}
                    className="w-full accent-blue-600"
                  />
                </div>
              </div>

              {/* Experience */}
              <div className="mb-6">
                <h4 className="font-semibold mb-3">Experience</h4>
                <div className="space-y-2">
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="experience"
                      checked={selectedExperience === 'all'}
                      onChange={() => setSelectedExperience('all')}
                      className="w-4 h-4 text-blue-600"
                    />
                    <span className="ml-2 text-sm">Any</span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="experience"
                      checked={selectedExperience === '5+'}
                      onChange={() => setSelectedExperience('5+')}
                      className="w-4 h-4 text-blue-600"
                    />
                    <span className="ml-2 text-sm">5+ Years</span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="experience"
                      checked={selectedExperience === '10+'}
                      onChange={() => setSelectedExperience('10+')}
                      className="w-4 h-4 text-blue-600"
                    />
                    <span className="ml-2 text-sm">10+ Years</span>
                  </label>
                </div>
              </div>

              {/* Need Help */}
              <div className="bg-blue-50 rounded-lg p-4 mt-6">
                <div className="flex items-start gap-3">
                  <div className="text-blue-600 text-2xl">ℹ️</div>
                  <div>
                    <h4 className="font-semibold text-sm mb-1">Need Help?</h4>
                    <p className="text-xs text-gray-600 mb-2">
                      Call our support team to book an appointment.
                    </p>
                    <a href="tel:042-345-678-90" className="text-blue-600 text-sm font-medium">
                      042-345-678-90
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Doctors List */}
          <div className="flex-1">
            <div className="mb-6">
              <div className="flex justify-between items-center">
                <div>
                  <h1 className="text-3xl font-bold text-gray-900">
                    Best {specializationNames[specializationId || 'cardiologist']} in Lahore
                  </h1>
                  <p className="text-gray-600 mt-2 flex items-center gap-2">
                    <span className="bg-gray-100 px-2 py-1 rounded text-sm">
                      ✓ 145 Verified Doctors available
                    </span>
                  </p>
                </div>
                <div>
                  <select className="border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option>Sort by: Relevance</option>
                    <option>Highest Rated</option>
                    <option>Most Reviewed</option>
                    <option>Lowest Fee</option>
                    <option>Earliest Available</option>
                  </select>
                </div>
              </div>
              
              {/* Active Filters */}
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">
                  {selectedLocation} ×
                </span>
                <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">
                  {specializationNames[specializationId || 'cardiologist']} ×
                </span>
              </div>
            </div>

            <div className="space-y-4">
              {loading ? (
                <div className="text-center py-8">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
                  <p className="mt-4 text-gray-600">Loading doctors...</p>
                </div>
              ) : error ? (
                <div className="text-center py-8">
                  <p className="text-red-600">{error}</p>
                  <button
                    onClick={() => window.location.reload()}
                    className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-lg"
                  >
                    Retry
                  </button>
                </div>
              ) : doctors?.length === 0 ? (
                <div className="text-center py-8">
                  <p className="text-gray-600">No doctors found for this specialization.</p>
                </div>
              ) : (
               doctors  && doctors?.map((doctor) => (
                  <div
                    key={doctor?.id}
                    className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow"
                  >
                    <div className="flex gap-6">
                      {/* Doctor Image */}
                      <div className="flex-shrink-0">
                        <div className="w-32 h-32 bg-gradient-to-br from-blue-400 to-blue-600 rounded-lg flex items-center justify-center text-white text-3xl font-bold relative">
                          {doctor?.user?.first_name[0]}
                          {doctor?.verified && (
                            <div className="absolute -top-2 -right-2 bg-blue-600 rounded-full p-1.5">
                              <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                              </svg>
                            </div>
                          )}
                          {doctor?.topRated && (
                            <div className="absolute -top-2 -left-2 bg-yellow-500 text-white text-xs font-bold px-2 py-1 rounded">
                              TOP RATED
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Doctor Info */}
                      <div className="flex-1">
                        <div className="flex justify-between">
                          <div>
                            <h3 className="text-xl font-bold text-gray-900 mb-1">
                              {doctor?.user?.first_name || "Dr. Unknown"}
                            </h3>
                            <p className="text-blue-600 font-medium mb-1">
                              {doctor?.specialization}
                            </p>
                            <p className="text-sm text-gray-600 mb-2">
                              {doctor?.doctor_bio?.education}
                            </p>
                            <div className="flex items-center gap-4 text-sm mb-3">
                              <span className="flex items-center gap-1">
                                <span className="text-gray-600">🕐</span>
                                <span className="font-medium">{doctor?.doctor_bio?.experience} Years Exp.</span>
                              </span>
                              <span className="flex items-center gap-1">
                                <span className="text-yellow-500">⭐</span>
                                <span className="font-semibold">5</span>
                                <span className="text-gray-600">Good</span>
                              </span>
                              <span className="flex items-center gap-1">
                                <span className="text-green-600">👍</span>
                                <span className="font-medium">100% Satisfied</span>
                              </span>
                            </div>
                            <p className="text-gray-700 text-sm mb-3">
                              {doctor?.description}
                            </p>
                          </div>
                        </div>

                        {/* Hospital Info */}
                        <div className="bg-gray-50 rounded-lg p-3 mb-3">
                          <div className="flex items-start gap-2">
                            <span className="text-gray-600">📍</span>
                            <div>
                              <p className="font-medium text-sm">{doctor?.hospital}</p>
                              <p className="text-xs text-gray-600">{doctor.hospitalAddress}</p>
                              <div className="flex gap-2 mt-2">
                                <span className="text-xs text-gray-600">
                                  <span className="font-medium">{doctor?.pmdc}</span>
                                </span>
                                <span className="text-xs text-gray-600">•</span>
                                <span className="text-xs text-gray-600">
                                  <span className="font-medium">Wait time under {doctor?.waitTime}</span>
                                </span>
                                <span className="text-xs text-gray-600">•</span>
                                <span className="text-xs text-gray-600">
                                  <span className="font-medium">Secure & Private Booking</span>
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Actions */}
                        <div className="flex justify-between items-center">
                          <div>
                            <p className="text-sm text-gray-600">
                            </p>
                          </div>
                          <div className="flex gap-3">
                            <button
                              onClick={() => handleDoctorClick(doctor?.id)}
                              className="border border-blue-600 text-blue-600 px-6 py-2 rounded-lg font-medium hover:bg-blue-50 transition-colors"
                            >
                              View Profile
                            </button>
                            <button
                              onClick={() => handleDoctorClick(doctor?.id)}
                              className="bg-blue-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors"
                            >
                              Book Appointment →
                            </button>
                          </div>
                        </div>
                        {doctor?.videoConsult && (
                          <div className="mt-2">
                            <span className="inline-flex items-center gap-1 text-xs bg-green-50 text-green-700 px-2 py-1 rounded">
                              <span>📹</span> Video Consult Available
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Pagination */}
            <div className="mt-8 flex justify-center gap-2">
              <button className="px-3 py-2 border border-gray-300 rounded hover:bg-gray-50">
                ←
              </button>
              <button className="px-4 py-2 bg-blue-600 text-white rounded">1</button>
              <button className="px-4 py-2 border border-gray-300 rounded hover:bg-gray-50">2</button>
              <button className="px-4 py-2 border border-gray-300 rounded hover:bg-gray-50">3</button>
              <span className="px-4 py-2">...</span>
              <button className="px-4 py-2 border border-gray-300 rounded hover:bg-gray-50">10</button>
              <button className="px-3 py-2 border border-gray-300 rounded hover:bg-gray-50">
                →
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SpecializationDoctors;
