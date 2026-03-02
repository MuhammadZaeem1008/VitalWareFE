import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { updateDoctorBio } from '../redux/users/action';
import type { AppDispatch } from '../redux/store';
import type { RootState } from '../redux/rootReducer';
import EditAvailabilityModal from '../components/EditAvailabilityModal';
import EditAboutModal from '../components/EditAboutModal';
import EditFeesModal from '../components/EditFeesModal';
import EditExperienceModal from '../components/EditExperienceModal';
import EditEducationModal from '../components/EditEducationModal';
import DoctorBioForm from '../components/DoctorBioForm';

interface Experience {
  id: string;
  position: string;
  hospital: string;
  duration: string;
}

interface Education {
  id: string;
  degree: string;
  institution: string;
  year: string;
}

interface Fee {
  id: string;
  type: string;
  amount: number;
}

const DoctorDashboard = () => {
  const dispatch = useDispatch<AppDispatch>();
  const doctorBio = useSelector((state: RootState) => state.users.doctorBio);
  const currentUser = useSelector((state: RootState) => state.users.user);
  const getFirstNameFromToken = (token: string | null) => {
    if (!token) return null;
    try {
      const parts = token.split('.');
      if (parts.length < 2) return null;
      const payload = JSON.parse(atob(parts[1].replace(/-/g, '+').replace(/_/g, '/')));
      return payload.first_name || payload.username || (payload.user && (payload.user.first_name || payload.user.username)) || null;
    } catch {
      return null;
    }
  };

  const getDisplayFirstName = () => {
    if (currentUser?.first_name) return currentUser.first_name;
    try {
      const auth = JSON.parse(localStorage.getItem('auth') || 'null');
      if (auth?.user?.first_name) return auth.user.first_name;
      const token = auth?.access || auth?.token || null;
      const fromToken = getFirstNameFromToken(token);
      if (fromToken) return fromToken;
    } catch {}
    return null;
  };

  const displayFirstName = getDisplayFirstName();

  const [availability, setAvailability] = useState({
    date: new Date().toISOString().split('T')[0], // Today's date in YYYY-MM-DD format
    startTime: '09:00',
    endTime: '17:00',
  });

  const [aboutMe, setAboutMe] = useState(
    'Dr. Ali Raza is a dedicated Cardiologist with over 10 years of experience in diagnosing and treating cardiovascular diseases. He graduated from King Edward Medical University and has served as a Senior Registrar at Jinnah Hospital. Dr. Ali is committed to providing compassionate care and promoting heart health through preventive measures and advanced treatments.'
  );

  const [experiences, setExperiences] = useState<Experience[]>([
    {
      id: '1',
      position: 'Senior Registrar',
      hospital: 'Jinnah Hospital, Lahore',
      duration: '2018 - Present',
    },
    {
      id: '2',
      position: 'Resident Medical Officer',
      hospital: 'Mayo Hospital',
      duration: '2015 - 2018',
    },
  ]);

  const [education, setEducation] = useState<Education[]>([
    {
      id: '1',
      degree: 'FCPS Cardiology',
      institution: 'College of Physicians and Surgeons Pakistan',
      year: '2018',
    },
    {
      id: '2',
      degree: 'MBBS',
      institution: 'King Edward Medical University',
      year: '2012',
    },
  ]);

  const [fees, setFees] = useState<Fee[]>([
    { id: '1', type: 'Video Consultation', amount: 1500 },
    { id: '2', type: 'Clinic Visit', amount: 2500 },
  ]);

  const [patientsChecked] = useState(1240);
  const [revenue] = useState(450000);
  const [percentageIncrease] = useState(12);
  const [revenueIncrease] = useState(5);

  const [isAvailabilityModalOpen, setIsAvailabilityModalOpen] = useState(false);
  const [isAboutModalOpen, setIsAboutModalOpen] = useState(false);
  const [isFeesModalOpen, setIsFeesModalOpen] = useState(false);
  const [isExperienceModalOpen, setIsExperienceModalOpen] = useState(false);
  const [isEducationModalOpen, setIsEducationModalOpen] = useState(false);

  const [toast, setToast] = useState<{ type: 'success' | 'error' | 'info'; message: string } | null>(null);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 3500);
    return () => clearTimeout(t);
  }, [toast]);

  useEffect(() => {
    if (doctorBio) {
      if (doctorBio.about) setAboutMe(doctorBio.about);
      if (doctorBio.experience) setExperiences(doctorBio.experience);
      if (doctorBio.education) setEducation(doctorBio.education);
      if (doctorBio.fees) setFees(doctorBio.fees);
    }
  }, [doctorBio]);

  const handleSaveAbout = async (newAbout: string) => {
    const prev = aboutMe;
    // optimistic update
    setAboutMe(newAbout);
    setToast({ type: 'info', message: 'Saving about...' });
    try {
      const payload = { about: newAbout, experience: experiences, education, fees };
      await dispatch(updateDoctorBio(payload));
      setToast({ type: 'success', message: 'About saved' });
    } catch (err: any) {
      setAboutMe(prev);
      setToast({ type: 'error', message: err?.message || 'Failed to save about' });
    }
  };

  const handleSaveFees = async (newFees: Fee[]) => {
    const prev = fees;
    setFees(newFees);
    setToast({ type: 'info', message: 'Saving fees...' });
    try {
      const payload = { about: aboutMe, experience: experiences, education, fees: newFees };
      await dispatch(updateDoctorBio(payload));
      setToast({ type: 'success', message: 'Fees saved' });
    } catch (err: any) {
      setFees(prev);
      setToast({ type: 'error', message: err?.message || 'Failed to save fees' });
    }
  };

  const handleSaveExperience = async (newExperiences: Experience[]) => {
    const prev = experiences;
    setExperiences(newExperiences);
    setToast({ type: 'info', message: 'Saving experience...' });
    try {
      const payload = { about: aboutMe, experience: newExperiences, education, fees };
      await dispatch(updateDoctorBio(payload));
      setToast({ type: 'success', message: 'Experience saved' });
    } catch (err: any) {
      setExperiences(prev);
      setToast({ type: 'error', message: err?.message || 'Failed to save experience' });
    }
  };

  const handleSaveEducation = async (newEducation: Education[]) => {
    const prev = education;
    setEducation(newEducation);
    setToast({ type: 'info', message: 'Saving education...' });
    try {
      const payload = { about: aboutMe, experience: experiences, education: newEducation, fees };
      await dispatch(updateDoctorBio(payload));
      setToast({ type: 'success', message: 'Education saved' });
    } catch (err: any) {
      setEducation(prev);
      setToast({ type: 'error', message: err?.message || 'Failed to save education' });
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
          <a
            href="#"
            className="flex items-center gap-3 px-4 py-3 bg-blue-50 text-blue-600 rounded-lg font-medium"
          >
            <span>📊</span>
            <span>Dashboard</span>
          </a>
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
                {(() => {
                  const name = displayFirstName || currentUser?.username || '';
                  const ln = currentUser?.last_name || '';
                  return (name || ln) ? ((name[0] || '') + (ln[0] || '')).toUpperCase() : (currentUser?.username || 'D').slice(0, 1).toUpperCase();
                })()}
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold text-gray-900">{displayFirstName ? `Dr. ${displayFirstName}` : (currentUser?.username || 'Doctor')} {currentUser?.last_name || ''}</p>
                <p className="text-xs text-gray-500">{currentUser?.specialization || 'Doctor'}</p>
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
            <h1 className="text-3xl font-bold text-gray-900 mb-1">Good Morning, {currentUser?.first_name ? `Dr. ${currentUser.first_name}` : 'Doctor'}</h1>
            <p className="text-gray-600">Here's your daily practice overview and schedule.</p>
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
            <button className="bg-blue-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors">
              + Add Patient
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-3 gap-6 mb-8">
          {/* Availability Card */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                <span className="text-blue-600 text-xl">🕐</span>
              </div>
              <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-semibold rounded-full">
                {new Date(availability.date).toLocaleDateString()}
              </span>
            </div>
            <p className="text-sm text-gray-600 mb-2">Availability</p>
            <p className="text-2xl font-bold text-gray-900 mb-4">
              {availability.startTime} - {availability.endTime}
            </p>
            <p className="text-xs text-gray-500 mb-4">Mon - Fri</p>
            <button
              onClick={() => setIsAvailabilityModalOpen(true)}
              className="w-full py-2 border border-blue-600 text-blue-600 rounded-lg font-medium hover:bg-blue-50 transition-colors"
            >
              Edit Availability →
            </button>
          </div>

          {/* Patients Checked Card */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                <span className="text-purple-600 text-xl">📊</span>
              </div>
              <span className="text-green-600 text-sm font-semibold">↗ +{percentageIncrease}%</span>
            </div>
            <p className="text-sm text-gray-600 mb-2">Patients Checked</p>
            <p className="text-3xl font-bold text-gray-900 mb-1">{patientsChecked.toLocaleString()}</p>
            <p className="text-xs text-gray-500">Total this month</p>
          </div>

          {/* Revenue Card */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
                <span className="text-orange-600 text-xl">💰</span>
              </div>
              <span className="text-green-600 text-sm font-semibold">↗ +{revenueIncrease}%</span>
            </div>
            <p className="text-sm text-gray-600 mb-2">Revenue Generated</p>
            <p className="text-3xl font-bold text-gray-900 mb-1">PKR {revenue.toLocaleString()}</p>
            <p className="text-xs text-gray-500">Total earnings</p>
          </div>
        </div>

        {/* Doctor Bio (simple inline form) */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-900">Doctor Bio</h2>
            <span className="text-sm text-gray-500">Edit your bio and press Save</span>
          </div>

          <div>
            <div className="grid grid-cols-1 gap-6">
              <div>
                {/* import the simple form component */}
                {/* lazy inline to avoid extra markup in this file */}
                <div className=""> 
                  {/* We'll render a lightweight form component */}
                </div>
              </div>
              <div>
                {/* Render the dedicated component file */}
                {/* eslint-disable-next-line @typescript-eslint/ban-ts-comment */}
                {/* @ts-ignore */}
                <DoctorBioForm />
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Modals */}
      <EditAvailabilityModal
        isOpen={isAvailabilityModalOpen}
        onClose={() => setIsAvailabilityModalOpen(false)}
        availability={availability}
        onSave={setAvailability}
      />
      <EditAboutModal
        isOpen={isAboutModalOpen}
        onClose={() => setIsAboutModalOpen(false)}
        aboutMe={aboutMe}
        onSave={handleSaveAbout}
      />
      <EditFeesModal
        isOpen={isFeesModalOpen}
        onClose={() => setIsFeesModalOpen(false)}
        fees={fees}
        onSave={handleSaveFees}
      />
      <EditExperienceModal
        isOpen={isExperienceModalOpen}
        onClose={() => setIsExperienceModalOpen(false)}
        experiences={experiences}
        onSave={handleSaveExperience}
      />
      <EditEducationModal
        isOpen={isEducationModalOpen}
        onClose={() => setIsEducationModalOpen(false)}
        education={education}
        onSave={handleSaveEducation}
      />
    </div>
  );
};

export default DoctorDashboard;
