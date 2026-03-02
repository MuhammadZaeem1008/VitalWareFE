import { useState } from 'react';
import { Link } from 'react-router-dom';

interface Review {
  id: string;
  patientName: string;
  patientInitials: string;
  date: string;
  appointmentType: string;
  rating: number;
  comment: string;
  isVerified: boolean;
  reply?: string;
  replyDate?: string;
  color: string;
  isPending?: boolean;
}

const Reviews = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('Newest');
  const [replyingTo, setReplyingTo] = useState<string | null>(null);
  const [replyText, setReplyText] = useState('');

  const reviews: Review[] = [
    {
      id: '1',
      patientName: 'Ahmed Sultan',
      patientInitials: 'AS',
      date: 'Nov 12, 2023',
      appointmentType: 'Heart Checkup',
      rating: 5,
      comment: 'Dr. Ali is extremely professional. He listened to my problems patiently and prescribed very effective medicines. The clinic environment was very clean and staff was cooperative. Highly recommended for anyone with cardiac issues!',
      isVerified: true,
      reply: 'Thank you for your kind words, Ahmed. I am glad to hear about your recovery. Please don\'t hesitate to reach out if you need further assistance.',
      replyDate: 'Nov 13, 2023',
      color: 'bg-blue-400',
    },
    {
      id: '2',
      patientName: 'Maria Khan',
      patientInitials: 'MK',
      date: '2 days ago',
      appointmentType: 'Video Consultation',
      rating: 4,
      comment: 'The doctor was knowledgeable, but the waiting time for the video call was a bit long. I waited about 20 minutes past my appointment time. The connection was also breaking up a few times which made it hard to communicate effectively.',
      isVerified: false,
      color: 'bg-pink-500',
      isPending: true,
    },
    {
      id: '3',
      patientName: 'Zain Raza',
      patientInitials: 'ZR',
      date: 'Oct 25, 2023',
      appointmentType: 'Clinic Visit',
      rating: 5,
      comment: 'Excellent experience! Dr. Ali took time to explain everything thoroughly. His expertise in cardiology is truly impressive. The diagnosis was accurate and treatment plan very effective.',
      isVerified: true,
      color: 'bg-orange-500',
    },
    {
      id: '4',
      patientName: 'Fatima Noor',
      patientInitials: 'FN',
      date: 'Oct 20, 2023',
      appointmentType: 'Follow-up Visit',
      rating: 5,
      comment: 'Very caring and attentive doctor. Made me feel comfortable throughout the consultation. Explained all my concerns in detail and provided practical health advice.',
      isVerified: true,
      reply: 'Thank you Fatima! Wishing you continued good health.',
      replyDate: 'Oct 21, 2023',
      color: 'bg-purple-500',
    },
    {
      id: '5',
      patientName: 'Hassan Ali',
      patientInitials: 'HA',
      date: 'Oct 15, 2023',
      appointmentType: 'Heart Checkup',
      rating: 5,
      comment: 'Outstanding service! The doctor is very professional and knowledgeable. He answered all my questions and provided clear explanations about my heart condition.',
      isVerified: true,
      color: 'bg-teal-500',
    },
  ];

  const stats = {
    overallRating: 4.9,
    totalReviews: 1240,
    newThisWeek: 24,
    responseRate: 98,
    totalRatings: 450,
  };

  const getFilteredReviews = () => {
    let filtered = reviews.filter(review =>
      review.patientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      review.comment.toLowerCase().includes(searchQuery.toLowerCase())
    );

    if (sortBy === 'Newest') {
      filtered = filtered.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    } else if (sortBy === 'Highest Rating') {
      filtered = filtered.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === 'Lowest Rating') {
      filtered = filtered.sort((a, b) => a.rating - b.rating);
    }

    return filtered;
  };

  const handleReply = (reviewId: string) => {
    // Handle reply submission
    console.log(`Reply to ${reviewId}:`, replyText);
    setReplyingTo(null);
    setReplyText('');
  };

  const renderStars = (rating: number) => {
    return (
      <div className="flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <span key={star} className={star <= rating ? 'text-yellow-400' : 'text-gray-300'}>
            ⭐
          </span>
        ))}
      </div>
    );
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
            className="flex items-center gap-3 px-4 py-3 bg-blue-50 text-blue-600 rounded-lg font-medium"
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
            <h1 className="text-3xl font-bold text-gray-900 mb-1">Reviews</h1>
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

        {/* Stats Cards */}
        <div className="grid grid-cols-3 gap-6 mb-8">
          {/* Overall Rating */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="text-5xl font-bold text-gray-900 mb-2">{stats.overallRating}</p>
                {renderStars(Math.round(stats.overallRating))}
              </div>
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-900 mb-1">Overall Rating</p>
              <p className="text-xs text-gray-500">(Based on {stats.totalRatings} reviews)</p>
            </div>
          </div>

          {/* Total Reviews */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                <span className="text-blue-600 text-xl">💬</span>
              </div>
            </div>
            <p className="text-3xl font-bold text-gray-900 mb-1">{stats.totalReviews.toLocaleString()}</p>
            <p className="text-sm text-gray-600">Total Reviews Received</p>
            <p className="text-xs text-green-600 font-semibold mt-1">+{stats.newThisWeek} this week</p>
          </div>

          {/* Response Rate */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                <span className="text-green-600 text-xl">✓</span>
              </div>
            </div>
            <p className="text-3xl font-bold text-gray-900 mb-1">{stats.responseRate}%</p>
            <p className="text-sm text-gray-600">Response Rate</p>
            <p className="text-xs text-green-600 font-semibold mt-1">Keep it up!</p>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="flex items-center gap-4 mb-6">
          <div className="flex-1 relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">🔍</span>
            <input
              type="text"
              placeholder="Search by patient name or keywords..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
            />
          </div>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none bg-white"
          >
            <option>Newest</option>
            <option>Oldest</option>
            <option>Highest Rating</option>
            <option>Lowest Rating</option>
          </select>
          <button className="px-4 py-3 border border-gray-300 rounded-lg font-medium text-gray-700 hover:bg-gray-50 transition-colors flex items-center gap-2">
            <span>🔧</span>
            Filter
          </button>
        </div>

        {/* Reviews List */}
        <div className="space-y-6">
          {getFilteredReviews().map((review) => (
            <div key={review.id} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-start gap-4">
                {/* Patient Avatar */}
                <div className={`w-12 h-12 ${review.color} rounded-full flex items-center justify-center text-white font-bold flex-shrink-0`}>
                  {review.patientInitials}
                </div>

                {/* Review Content */}
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="font-semibold text-gray-900">{review.patientName}</h3>
                      <p className="text-sm text-gray-500">
                        {review.date} • {review.appointmentType}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      {renderStars(review.rating)}
                      {review.isVerified && (
                        <span className="bg-green-100 text-green-700 text-xs font-semibold px-3 py-1 rounded-full">
                          Verified Patient
                        </span>
                      )}
                      {review.isPending && (
                        <div className="relative">
                          <div className="bg-red-500 text-white text-xs font-bold px-3 py-6 rounded-lg transform rotate-45 absolute -right-8 -top-3 shadow-lg">
                            <span className="block transform -rotate-45">PENDING</span>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  <p className="text-gray-700 mb-4 leading-relaxed">{review.comment}</p>

                  {/* Doctor's Reply */}
                  {review.reply && (
                    <div className="bg-blue-50 border-l-4 border-blue-500 rounded-lg p-4 mb-4">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-blue-600 text-sm">↩</span>
                        <span className="text-sm font-semibold text-blue-900">Your Reply</span>
                        <span className="text-xs text-gray-500">{review.replyDate}</span>
                      </div>
                      <p className="text-sm text-gray-700 italic">"{review.reply}"</p>
                    </div>
                  )}

                  {/* Reply Form */}
                  {replyingTo === review.id ? (
                    <div className="mt-4">
                      <textarea
                        value={replyText}
                        onChange={(e) => setReplyText(e.target.value)}
                        placeholder="Write your reply..."
                        rows={3}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none resize-none"
                      />
                      <div className="flex items-center gap-2 mt-2">
                        <button
                          onClick={() => handleReply(review.id)}
                          className="px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors text-sm"
                        >
                          Send Reply
                        </button>
                        <button
                          onClick={() => setReplyingTo(null)}
                          className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors text-sm"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    !review.reply && (
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => setReplyingTo(review.id)}
                          className="px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors text-sm flex items-center gap-2"
                        >
                          ↩ Reply to Review
                        </button>
                        <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors text-sm flex items-center gap-2">
                          🚩 Report
                        </button>
                      </div>
                    )
                  )}
                </div>
              </div>
            </div>
          ))}

          {getFilteredReviews().length === 0 && (
            <div className="text-center py-12 bg-white rounded-xl border border-gray-200">
              <div className="text-6xl mb-4">⭐</div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">No reviews found</h3>
              <p className="text-gray-600">No reviews match your search criteria.</p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="text-center mt-8 text-sm text-gray-500">
          © 2023 VitalWare. All rights reserved.
        </div>
      </main>
    </div>
  );
};

export default Reviews;
