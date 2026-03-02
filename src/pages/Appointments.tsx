import { useState } from 'react';
import { Link } from 'react-router-dom';

interface Appointment {
  id: string;
  patientName: string;
  patientInitials: string;
  gender: string;
  age: number;
  time: string;
  duration: string;
  symptoms: string;
  type: 'Video Consultation' | 'Clinic Visit';
  paymentStatus: 'Paid' | 'Payment Pending';
  status: 'Confirmed' | 'Pending' | 'Completed' | 'Cancelled' | 'Scheduled';
  date: string;
  color: string;
}

const Appointments = () => {
  const [activeTab, setActiveTab] = useState<'upcoming' | 'pending' | 'completed' | 'cancelled'>('upcoming');
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState('All Types');
  const [selectedDate, setSelectedDate] = useState('');

  const appointments: Appointment[] = [
    {
      id: '1',
      patientName: 'Sarah Ahmed',
      patientInitials: 'SA',
      gender: 'Female',
      age: 28,
      time: '10:30 AM',
      duration: '30 min',
      symptoms: 'Symptoms: Severe migraine, sensitivity to light, nausea since 2 days.',
      type: 'Video Consultation',
      paymentStatus: 'Paid',
      status: 'Confirmed',
      date: 'Wed, 24 Oct 2023',
      color: 'bg-purple-500',
    },
    {
      id: '2',
      patientName: 'Muhammad Khan',
      patientInitials: 'MK',
      gender: 'Male',
      age: 45,
      time: '02:15 PM',
      duration: '15 min',
      symptoms: 'Symptoms: Routine check-up for blood pressure monitoring.',
      type: 'Clinic Visit',
      paymentStatus: 'Payment Pending',
      status: 'Pending',
      date: 'Wed, 24 Oct 2023',
      color: 'bg-blue-500',
    },
    {
      id: '3',
      patientName: 'Zainab Ali',
      patientInitials: 'ZA',
      gender: 'Female',
      age: 32,
      time: '09:00 AM',
      duration: '30 min',
      symptoms: 'Symptoms: Follow up consultation regarding cholesterol levels.',
      type: 'Video Consultation',
      paymentStatus: 'Paid',
      status: 'Scheduled',
      date: 'Thu, 25 Oct 2023',
      color: 'bg-teal-500',
    },
    {
      id: '4',
      patientName: 'Usman Raza',
      patientInitials: 'UR',
      gender: 'Male',
      age: 50,
      time: '11:00 AM',
      duration: '45 min',
      symptoms: 'Symptoms: Chest pain and breathing difficulties.',
      type: 'Clinic Visit',
      paymentStatus: 'Paid',
      status: 'Cancelled',
      date: 'Thu, 25 Oct 2023',
      color: 'bg-gray-500',
    },
  ];

  const stats = {
    totalToday: 12,
    pending: 3,
    completed: 8,
    cancelled: 1,
  };

  const getFilteredAppointments = () => {
    return appointments.filter(apt => {
      const matchesTab = 
        (activeTab === 'upcoming' && (apt.status === 'Confirmed' || apt.status === 'Scheduled')) ||
        (activeTab === 'pending' && apt.status === 'Pending') ||
        (activeTab === 'completed' && apt.status === 'Completed') ||
        (activeTab === 'cancelled' && apt.status === 'Cancelled');
      
      const matchesSearch = apt.patientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           apt.id.includes(searchQuery);
      
      const matchesType = filterType === 'All Types' || apt.type === filterType;
      
      return matchesTab && matchesSearch && matchesType;
    });
  };

  const groupedAppointments = getFilteredAppointments().reduce((groups, apt) => {
    const date = apt.date;
    if (!groups[date]) {
      groups[date] = [];
    }
    groups[date].push(apt);
    return groups;
  }, {} as Record<string, Appointment[]>);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="fixed left-0 top-0 h-full w-64 bg-white border-r border-gray-200 p-6">
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-2">
            <div className="bg-blue-600 text-white w-10 h-10 rounded-lg flex items-center justify-center font-bold text-xl">
              G
            </div>
            <div>
              <h1 className="text-lg font-bold text-gray-900">VitalWare</h1>
              <p className="text-xs text-gray-500">Doctor Portal</p>
            </div>
          </div>
        </div>

        <nav className="space-y-2">
          <Link
            to="/doctor/dashboard"
            className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-lg"
          >
            <span>📊</span>
            <span>Dashboard</span>
          </Link>
          <Link
            to="/doctor/appointments"
            className="flex items-center gap-3 px-4 py-3 bg-blue-50 text-blue-600 rounded-lg font-medium"
          >
            <span>📅</span>
            <span>Appointments</span>
          </Link>
          <Link
            to="/doctor/patients"
            className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-lg"
          >
            <span>👥</span>
            <span>My Patients</span>
          </Link>
          <Link
            to="/doctor/reviews"
            className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-lg"
          >
            <span>⭐</span>
            <span>Reviews</span>
          </Link>
          <Link
            to="/doctor/earnings"
            className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-lg"
          >
            <span>💰</span>
            <span>Earnings</span>
          </Link>
        </nav>

        <div className="absolute bottom-6 left-6 right-6">
          <Link
            to="/doctor/settings"
            className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-lg"
          >
            <span>⚙️</span>
            <span>Settings</span>
          </Link>
          <div className="mt-4 border-t border-gray-200 pt-4">
            <div className="flex items-center gap-3 px-4 py-3 mb-2">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white font-bold">
                AR
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold text-gray-900">Dr. Ali Raza</p>
                <p className="text-xs text-gray-500">Cardiologist</p>
              </div>
            </div>
            <Link
              to="/login"
              className="flex items-center justify-center gap-2 px-4 py-2 bg-red-50 text-red-600 rounded-lg font-medium hover:bg-red-100 transition-colors text-sm"
            >
              <span>🚪</span>
              Logout
            </Link>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="ml-64 p-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-1">My Appointments</h1>
            <p className="text-gray-600">Manage and track your upcoming patient consultations.</p>
          </div>
          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-gray-100 rounded-lg">
              <span className="text-xl">🔍</span>
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-lg relative">
              <span className="text-xl">🔔</span>
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-lg">
              <span className="text-xl">💬</span>
            </button>
            <button className="px-4 py-2 border border-gray-300 rounded-lg font-medium text-gray-700 hover:bg-gray-50 transition-colors flex items-center gap-2">
              📅 Calendar View
            </button>
            <button className="bg-blue-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors">
              + Book Appointment
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                <span className="text-blue-600 text-xl">📅</span>
              </div>
              <span className="text-sm text-gray-600">Total Today</span>
            </div>
            <p className="text-3xl font-bold text-gray-900">{stats.totalToday}</p>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center">
                <span className="text-yellow-600 text-xl">⏳</span>
              </div>
              <span className="text-sm text-gray-600">Pending</span>
            </div>
            <p className="text-3xl font-bold text-gray-900">{stats.pending}</p>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                <span className="text-green-600 text-xl">✓</span>
              </div>
              <span className="text-sm text-gray-600">Completed</span>
            </div>
            <p className="text-3xl font-bold text-gray-900">{stats.completed}</p>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                <span className="text-red-600 text-xl">✕</span>
              </div>
              <span className="text-sm text-gray-600">Cancelled</span>
            </div>
            <p className="text-3xl font-bold text-gray-900">{stats.cancelled}</p>
          </div>
        </div>

        {/* Appointments List */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          {/* Tabs */}
          <div className="flex items-center gap-6 border-b border-gray-200 mb-6">
            <button
              onClick={() => setActiveTab('upcoming')}
              className={`pb-3 px-2 font-medium transition-colors ${
                activeTab === 'upcoming'
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Upcoming
            </button>
            <button
              onClick={() => setActiveTab('pending')}
              className={`pb-3 px-2 font-medium transition-colors flex items-center gap-2 ${
                activeTab === 'pending'
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Pending Request
              <span className="bg-yellow-100 text-yellow-700 text-xs font-bold px-2 py-0.5 rounded-full">
                {stats.pending}
              </span>
            </button>
            <button
              onClick={() => setActiveTab('completed')}
              className={`pb-3 px-2 font-medium transition-colors ${
                activeTab === 'completed'
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Completed
            </button>
            <button
              onClick={() => setActiveTab('cancelled')}
              className={`pb-3 px-2 font-medium transition-colors ${
                activeTab === 'cancelled'
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Cancelled
            </button>
          </div>

          {/* Search and Filters */}
          <div className="flex items-center gap-4 mb-6">
            <div className="flex-1 relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">🔍</span>
              <input
                type="text"
                placeholder="Search by patient name or ID..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              />
            </div>
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none bg-white"
            >
              <option>All Types</option>
              <option>Video Consultation</option>
              <option>Clinic Visit</option>
            </select>
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
            />
          </div>

          {/* Appointment Cards */}
          <div className="space-y-6">
            {Object.entries(groupedAppointments).map(([date, apts]) => (
              <div key={date}>
                <h3 className="text-sm font-semibold text-gray-900 mb-4">
                  {date.includes('24') ? 'Today' : 'Tomorrow'} {date}
                </h3>
                <div className="space-y-4">
                  {apts.map((appointment) => (
                    <div
                      key={appointment.id}
                      className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                    >
                      <div className="flex items-start gap-4">
                        {/* Time */}
                        <div className="text-center min-w-[80px]">
                          <p className="text-lg font-bold text-gray-900">{appointment.time}</p>
                          <p className="text-xs text-gray-500">{appointment.duration}</p>
                        </div>

                        {/* Patient Avatar */}
                        <div className={`w-12 h-12 ${appointment.color} rounded-full flex items-center justify-center text-white font-bold flex-shrink-0`}>
                          {appointment.patientInitials}
                        </div>

                        {/* Details */}
                        <div className="flex-1">
                          <div className="flex items-start justify-between mb-2">
                            <div>
                              <h4 className="font-semibold text-gray-900">
                                {appointment.patientName}{' '}
                                <span className="text-sm font-normal text-gray-500">
                                  • {appointment.gender}, {appointment.age} yrs
                                </span>
                              </h4>
                              <p className="text-sm text-gray-600 mt-1">{appointment.symptoms}</p>
                            </div>
                            <div className="flex items-center gap-2">
                              {appointment.status === 'Confirmed' && (
                                <span className="text-xs font-semibold text-green-600 flex items-center gap-1">
                                  ● Confirmed
                                </span>
                              )}
                              {appointment.status === 'Pending' && (
                                <span className="text-xs font-semibold text-yellow-600 flex items-center gap-1">
                                  ★ Action Required
                                </span>
                              )}
                              {appointment.status === 'Scheduled' && (
                                <span className="text-xs font-semibold text-blue-600 flex items-center gap-1">
                                  ● Scheduled
                                </span>
                              )}
                              {appointment.status === 'Cancelled' && (
                                <span className="text-xs font-semibold text-red-600 flex items-center gap-1">
                                  ● Cancelled
                                </span>
                              )}
                            </div>
                          </div>

                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4 text-sm text-gray-600">
                              <span className="flex items-center gap-1">
                                📹 {appointment.type}
                              </span>
                              <span className={`flex items-center gap-1 ${
                                appointment.paymentStatus === 'Paid' ? 'text-green-600' : 'text-orange-600'
                              }`}>
                                💳 {appointment.paymentStatus}
                              </span>
                            </div>

                            {/* Action Buttons */}
                            <div className="flex items-center gap-2">
                              {appointment.status === 'Confirmed' && (
                                <>
                                  <button className="px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors text-sm">
                                    Join Call
                                  </button>
                                  <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg">
                                    ⋮
                                  </button>
                                </>
                              )}
                              {appointment.status === 'Pending' && (
                                <>
                                  <button className="px-4 py-2 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 transition-colors text-sm">
                                    Accept
                                  </button>
                                  <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors text-sm">
                                    Reschedule
                                  </button>
                                </>
                              )}
                              {appointment.status === 'Scheduled' && (
                                <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors text-sm">
                                  Reschedule
                                </button>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}

            {getFilteredAppointments().length === 0 && (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">📅</div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">No appointments found</h3>
                <p className="text-gray-600">
                  {activeTab === 'upcoming' && 'You have no upcoming appointments scheduled.'}
                  {activeTab === 'pending' && 'You have no pending appointment requests.'}
                  {activeTab === 'completed' && 'You have no completed appointments yet.'}
                  {activeTab === 'cancelled' && 'You have no cancelled appointments.'}
                </p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Appointments;
