import { useState } from 'react';
import { Link } from 'react-router-dom';

interface Transaction {
  id: string;
  patientName: string;
  patientInitials: string;
  service: string;
  date: string;
  amount: number;
  status: 'Paid' | 'Pending' | 'Processing';
  color: string;
}

const Earnings = () => {
  const [timeFilter, setTimeFilter] = useState('6 Months');
  const [selectedMonth, setSelectedMonth] = useState('This Month');

  const stats = {
    totalRevenue: 450000,
    revenueGrowth: 12.5,
    pendingClearance: 25000,
    clearanceDate: '3 days',
    availableFunds: 180000,
    avgPerPatient: 1850,
    avgGrowth: 5,
    totalVisits: 100,
  };

  const transactions: Transaction[] = [
    {
      id: '1',
      patientName: 'Sara Ahmed',
      patientInitials: 'SA',
      service: 'Video Consultation',
      date: 'Jun 12, 2023',
      amount: 1500,
      status: 'Paid',
      color: 'bg-blue-400',
    },
    {
      id: '2',
      patientName: 'Mohsin Khan',
      patientInitials: 'MK',
      service: 'Clinic Visit',
      date: 'Jun 12, 2023',
      amount: 2500,
      status: 'Pending',
      color: 'bg-pink-500',
    },
    {
      id: '3',
      patientName: 'Fatima Ali',
      patientInitials: 'FA',
      service: 'Video Consultation',
      date: 'Jun 11, 2023',
      amount: 1500,
      status: 'Paid',
      color: 'bg-purple-500',
    },
    {
      id: '4',
      patientName: 'Ahmed Raza',
      patientInitials: 'AR',
      service: 'Follow-up Visit',
      date: 'Jun 11, 2023',
      amount: 1000,
      status: 'Paid',
      color: 'bg-teal-500',
    },
    {
      id: '5',
      patientName: 'Zainab Malik',
      patientInitials: 'ZM',
      service: 'Procedure',
      date: 'Jun 10, 2023',
      amount: 5000,
      status: 'Processing',
      color: 'bg-orange-500',
    },
    {
      id: '6',
      patientName: 'Hassan Shah',
      patientInitials: 'HS',
      service: 'Video Consultation',
      date: 'Jun 10, 2023',
      amount: 1500,
      status: 'Paid',
      color: 'bg-green-500',
    },
  ];

  const incomeBreakdown = [
    { category: 'Video Consultations', percentage: 85, color: 'bg-blue-600' },
    { category: 'Clinic Visits', percentage: 25, color: 'bg-purple-600' },
    { category: 'Procedures', percentage: 10, color: 'bg-yellow-500' },
  ];

  const chartData = [
    { month: 'Jan', value: 30 },
    { month: 'Feb', value: 45 },
    { month: 'Mar', value: 35 },
    { month: 'Apr', value: 60 },
    { month: 'May', value: 50 },
    { month: 'Jun', value: 80 },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Paid':
        return 'bg-green-100 text-green-700';
      case 'Pending':
        return 'bg-yellow-100 text-yellow-700';
      case 'Processing':
        return 'bg-blue-100 text-blue-700';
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
            className="flex items-center gap-3 px-4 py-3 bg-blue-50 text-blue-600 rounded-lg font-medium"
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
            <h1 className="text-3xl font-bold text-gray-900 mb-1">Earnings & Payouts</h1>
            <p className="text-gray-600">Track your revenue streams, pending payments, and withdrawal history.</p>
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

        {/* Financial Overview */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-gray-900">Financial Overview</h2>
            <div className="flex items-center gap-3">
              <select
                value={selectedMonth}
                onChange={(e) => setSelectedMonth(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none bg-white"
              >
                <option>This Month</option>
                <option>Last Month</option>
                <option>Last 3 Months</option>
                <option>This Year</option>
              </select>
              <button className="px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors text-sm flex items-center gap-2">
                <span>⬇</span>
                Download Report
              </button>
            </div>
          </div>

          <div className="grid grid-cols-4 gap-6">
            {/* Total Revenue */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-gray-600">Total Revenue</p>
                <span className="bg-green-100 text-green-700 text-xs font-semibold px-2 py-1 rounded">
                  +{stats.revenueGrowth}%
                </span>
              </div>
              <p className="text-3xl font-bold text-gray-900 mb-1">
                PKR {stats.totalRevenue.toLocaleString()}
              </p>
              <p className="text-xs text-gray-500">This month</p>
            </div>

            {/* Pending Clearance */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-gray-600">Pending Clearance</p>
                <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center">
                  <span className="text-orange-600 text-lg">⏳</span>
                </div>
              </div>
              <p className="text-3xl font-bold text-gray-900 mb-1">
                PKR {stats.pendingClearance.toLocaleString()}
              </p>
              <p className="text-xs text-gray-500">Estimated release: {stats.clearanceDate}</p>
            </div>

            {/* Available Funds */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-gray-600">Available Funds</p>
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                  <span className="text-blue-600 text-lg">💵</span>
                </div>
              </div>
              <p className="text-3xl font-bold text-gray-900 mb-1">
                PKR {stats.availableFunds.toLocaleString()}
              </p>
              <button className="mt-2 text-xs text-blue-600 font-semibold hover:underline">
                Request Withdrawal
              </button>
            </div>

            {/* Avg Per Patient */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-gray-600">Avg. Per Patient</p>
                <span className="bg-green-100 text-green-700 text-xs font-semibold px-2 py-1 rounded">
                  +{stats.avgGrowth}%
                </span>
              </div>
              <p className="text-3xl font-bold text-gray-900 mb-1">
                PKR {stats.avgPerPatient.toLocaleString()}
              </p>
              <p className="text-xs text-gray-500">Based on last {stats.totalVisits} visits</p>
            </div>
          </div>
        </div>

        {/* Earnings Analytics */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-900">Earnings Analytics</h2>
            <div className="flex items-center gap-2">
              {['6 Months', '1 Year', 'All Time'].map((filter) => (
                <button
                  key={filter}
                  onClick={() => setTimeFilter(filter)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    timeFilter === filter
                      ? 'bg-gray-900 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>

          {/* Chart */}
          <div className="h-64 flex items-end justify-between gap-4 px-4">
            {chartData.map((data, index) => (
              <div key={index} className="flex-1 flex flex-col items-center gap-2">
                <div className="w-full bg-gray-100 rounded-t-lg relative" style={{ height: '200px' }}>
                  <div
                    className="absolute bottom-0 left-0 right-0 bg-blue-600 rounded-t-lg transition-all duration-300 hover:bg-blue-700"
                    style={{ height: `${data.value}%` }}
                  ></div>
                </div>
                <span className="text-sm text-gray-600 font-medium">{data.month}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Transactions & Income Breakdown */}
        <div className="grid grid-cols-3 gap-6">
          {/* Recent Transactions */}
          <div className="col-span-2 bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-gray-900">Recent Transactions</h2>
              <button className="text-sm text-blue-600 font-semibold hover:underline">
                View All
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">PATIENT</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">SERVICE</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">DATE</th>
                    <th className="text-right py-3 px-4 text-sm font-semibold text-gray-600">AMOUNT</th>
                    <th className="text-center py-3 px-4 text-sm font-semibold text-gray-600">STATUS</th>
                  </tr>
                </thead>
                <tbody>
                  {transactions.map((transaction) => (
                    <tr key={transaction.id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-3">
                          <div
                            className={`w-8 h-8 ${transaction.color} rounded-full flex items-center justify-center text-white text-xs font-bold`}
                          >
                            {transaction.patientInitials}
                          </div>
                          <span className="text-sm font-medium text-gray-900">
                            {transaction.patientName}
                          </span>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-sm text-gray-700">{transaction.service}</td>
                      <td className="py-3 px-4 text-sm text-gray-600">{transaction.date}</td>
                      <td className="py-3 px-4 text-right text-sm font-semibold text-gray-900">
                        PKR {transaction.amount.toLocaleString()}
                      </td>
                      <td className="py-3 px-4 text-center">
                        <span
                          className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(
                            transaction.status
                          )}`}
                        >
                          {transaction.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Income Breakdown */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Income Breakdown</h2>
            <div className="space-y-6">
              {incomeBreakdown.map((item, index) => (
                <div key={index}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-700">{item.category}</span>
                    <span className="text-sm font-bold text-gray-900">{item.percentage}%</span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-2">
                    <div
                      className={`${item.color} h-2 rounded-full transition-all duration-300`}
                      style={{ width: `${item.percentage}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-8 text-sm text-gray-500">
          © 2023 VitalWare. All rights reserved.Done by Muhammad Zaeem
        </div>
      </main>
    </div>
  );
};

export default Earnings;
