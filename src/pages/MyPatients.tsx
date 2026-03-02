import { useState } from 'react';
import { Link } from 'react-router-dom';

interface Patient {
  id: string;
  patientId: string;
  name: string;
  initials: string;
  gender: string;
  age: number;
  contact: string;
  email: string;
  lastVisit: string;
  status: 'Active' | 'Follow-up' | 'New Patient' | 'Discharged';
  color: string;
}

const MyPatients = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilter, setShowFilter] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const patients: Patient[] = [
    {
      id: '1',
      patientId: 'P-1023',
      name: 'Sara Ahmed',
      initials: 'SA',
      gender: 'Female',
      age: 28,
      contact: '+92 300 1234567',
      email: 'sara@example.com',
      lastVisit: 'Oct 24, 2023',
      status: 'Active',
      color: 'bg-purple-500',
    },
    {
      id: '2',
      patientId: 'P-1024',
      name: 'Muhammad Bilal',
      initials: 'MB',
      gender: 'Male',
      age: 45,
      contact: '+92 333 9878543',
      email: 'bilal.m@gmail.com',
      lastVisit: 'Oct 22, 2023',
      status: 'Follow-up',
      color: 'bg-pink-500',
    },
    {
      id: '3',
      patientId: 'P-1025',
      name: 'Ayesha Khan',
      initials: 'AK',
      gender: 'Female',
      age: 32,
      contact: '+92 345 5556677',
      email: 'ayesha.k@outlook.com',
      lastVisit: 'Oct 20, 2023',
      status: 'New Patient',
      color: 'bg-teal-500',
    },
    {
      id: '4',
      patientId: 'P-1026',
      name: 'Usman Tariq',
      initials: 'UT',
      gender: 'Male',
      age: 55,
      contact: '+92 321 4433221',
      email: 'usman.tariq@gmail.com',
      lastVisit: 'Sep 15, 2023',
      status: 'Discharged',
      color: 'bg-gray-500',
    },
    {
      id: '5',
      patientId: 'P-1027',
      name: 'Fatima Noor',
      initials: 'FN',
      gender: 'Female',
      age: 24,
      contact: '+92 312 9988776',
      email: 'fatima.noor@yahoo.com',
      lastVisit: 'Nov 01, 2023',
      status: 'Active',
      color: 'bg-pink-400',
    },
    {
      id: '6',
      patientId: 'P-1028',
      name: 'Ahmed Hassan',
      initials: 'AH',
      gender: 'Male',
      age: 38,
      contact: '+92 301 2233445',
      email: 'ahmed.h@gmail.com',
      lastVisit: 'Oct 18, 2023',
      status: 'Active',
      color: 'bg-blue-500',
    },
    {
      id: '7',
      patientId: 'P-1029',
      name: 'Zainab Malik',
      initials: 'ZM',
      gender: 'Female',
      age: 41,
      contact: '+92 333 7788990',
      email: 'zainab.malik@hotmail.com',
      lastVisit: 'Oct 25, 2023',
      status: 'Follow-up',
      color: 'bg-green-500',
    },
  ];

  const stats = {
    totalPatients: 1452,
    newThisMonth: 48,
    followUpsToday: 12,
    pendingReports: 5,
  };

  const getFilteredPatients = () => {
    return patients.filter(patient => {
      const matchesSearch = 
        patient.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        patient.patientId.toLowerCase().includes(searchQuery.toLowerCase()) ||
        patient.contact.includes(searchQuery) ||
        patient.email.toLowerCase().includes(searchQuery.toLowerCase());
      
      return matchesSearch;
    });
  };

  const filteredPatients = getFilteredPatients();
  const totalPages = Math.ceil(filteredPatients.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedPatients = filteredPatients.slice(startIndex, startIndex + itemsPerPage);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active':
        return 'bg-green-100 text-green-700';
      case 'Follow-up':
        return 'bg-orange-100 text-orange-700';
      case 'New Patient':
        return 'bg-blue-100 text-blue-700';
      case 'Discharged':
        return 'bg-gray-100 text-gray-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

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
            className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-lg"
          >
            <span>📅</span>
            <span>Appointments</span>
          </Link>
          <Link
            to="/doctor/patients"
            className="flex items-center gap-3 px-4 py-3 bg-blue-50 text-blue-600 rounded-lg font-medium"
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
            <h1 className="text-3xl font-bold text-gray-900 mb-1">My Patients</h1>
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
            <Link
              to="/login"
              className="px-4 py-2 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 transition-colors text-sm flex items-center gap-2"
            >
              <span>🚪</span>
              Logout
            </Link>
          </div>
        </div>

        {/* Search and Filter */}
        <div className="flex items-center gap-4 mb-6">
          <div className="flex-1 relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">🔍</span>
            <input
              type="text"
              placeholder="Search by patient name, ID, or contact number..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
            />
          </div>
          <button
            onClick={() => setShowFilter(!showFilter)}
            className="px-4 py-3 border border-gray-300 rounded-lg font-medium text-gray-700 hover:bg-gray-50 transition-colors flex items-center gap-2"
          >
            <span>🔧</span>
            Filter
          </button>
          <button className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors">
            + Add New Patient
          </button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <p className="text-sm text-gray-600 mb-2">Total Patients</p>
            <p className="text-3xl font-bold text-gray-900">{stats.totalPatients.toLocaleString()}</p>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <p className="text-sm text-gray-600 mb-2">New This Month</p>
            <p className="text-3xl font-bold text-gray-900">{stats.newThisMonth}</p>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <p className="text-sm text-gray-600 mb-2">Follow-Ups Today</p>
            <p className="text-3xl font-bold text-gray-900">{stats.followUpsToday}</p>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <p className="text-sm text-gray-600 mb-2">Pending Reports</p>
            <p className="text-3xl font-bold text-gray-900">{stats.pendingReports}</p>
          </div>
        </div>

        {/* Patients Table */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left px-6 py-4 text-xs font-semibold text-gray-600 uppercase">
                    Patient Name
                  </th>
                  <th className="text-left px-6 py-4 text-xs font-semibold text-gray-600 uppercase">
                    ID
                  </th>
                  <th className="text-left px-6 py-4 text-xs font-semibold text-gray-600 uppercase">
                    Contact
                  </th>
                  <th className="text-left px-6 py-4 text-xs font-semibold text-gray-600 uppercase">
                    Last Visit
                  </th>
                  <th className="text-left px-6 py-4 text-xs font-semibold text-gray-600 uppercase">
                    Status
                  </th>
                  <th className="text-left px-6 py-4 text-xs font-semibold text-gray-600 uppercase">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {paginatedPatients.map((patient) => (
                  <tr key={patient.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 ${patient.color} rounded-full flex items-center justify-center text-white font-semibold text-sm`}>
                          {patient.initials}
                        </div>
                        <div>
                          <p className="font-semibold text-gray-900">{patient.name}</p>
                          <p className="text-sm text-gray-500">
                            {patient.gender}, {patient.age} Years
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-sm text-gray-700">{patient.patientId}</p>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-sm text-gray-900">{patient.contact}</p>
                      <p className="text-xs text-gray-500">{patient.email}</p>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-sm text-gray-700">{patient.lastVisit}</p>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(patient.status)}`}>
                        {patient.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg" title="View Details">
                          👁️
                        </button>
                        <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg" title="Send Message">
                          💬
                        </button>
                        <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg" title="More Options">
                          ⋮
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-between px-6 py-4 border-t border-gray-200">
            <p className="text-sm text-gray-600">
              Showing {startIndex + 1} to {Math.min(startIndex + itemsPerPage, filteredPatients.length)} of {filteredPatients.length} patients
            </p>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                disabled={currentPage === 1}
                className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Previous
              </button>
              <button
                onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                disabled={currentPage === totalPages}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Next
              </button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-8 text-sm text-gray-500">
          © 2023 VitalWare. All rights reserved.
        </div>
      </main>
    </div>
  );
};

export default MyPatients;
