import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import PatientSignup from './pages/PatientSignup';
import DoctorSignup from './pages/DoctorSignup';
import Login from './pages/Login';
import DoctorDashboard from './pages/DoctorDashboard';
import Appointments from './pages/Appointments';
import MyPatients from './pages/MyPatients';
import Reviews from './pages/Reviews';
import Earnings from './pages/Earnings';
import Settings from './pages/Settings';
import PatientDashboard from './pages/PatientDashboard';
import SpecializationDoctors from './pages/SpecializationDoctors';
import DoctorDetail from './pages/DoctorDetail';
import Payment from './pages/Payment';
import BookingConfirmation from './pages/BookingConfirmation';
import './App.css';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<PatientDashboard />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup/patient" element={<PatientSignup />} />
        <Route path="/signup/doctor" element={<DoctorSignup />} />
        
        {/* Patient Routes */}
        <Route path="/patient/dashboard" element={<PatientDashboard />} />
        <Route path="/specializations/:specializationId" element={<SpecializationDoctors />} />
        <Route path="/doctor/:doctorId" element={<DoctorDetail />} />
        <Route path="/payment/:doctorId" element={<Payment />} />
        <Route path="/booking-confirmation/:doctorId" element={<BookingConfirmation />} />
        
        {/* Doctor Routes */}
        <Route path="/doctor/dashboard" element={<DoctorDashboard />} />
        <Route path="/doctor/appointments" element={<Appointments />} />
        <Route path="/doctor/patients" element={<MyPatients />} />
        <Route path="/doctor/reviews" element={<Reviews />} />
        <Route path="/doctor/earnings" element={<Earnings />} />
        <Route path="/doctor/settings" element={<Settings />} />
      </Routes>
    </Router>
  );
}

export default App;
