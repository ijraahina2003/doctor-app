import React from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import DashboardLayout from './modules/dashboard/components/DashboardLayout'
import DashboardHome from './modules/dashboard/pages/DashboardHome'
import Login from './modules/membership/pages/Login'
import Signup from './modules/membership/pages/Signup'
import AppointmentsPage from './modules/appointments/pages/AppointmentsPage'
import PaymentsPage from './modules/payments/pages/PaymentsPage'
import ProfilePage from './modules/membership/pages/ProfilePage'
import SalaryPage from './modules/doctor/pages/SalaryPage'
import DoctorsPage from './modules/dashboard/pages/DoctorsPage'
import PatientsPage from './modules/dashboard/pages/PatientsPage'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        <Route path="/" element={<DashboardLayout />}>
          <Route index element={<DashboardHome />} />
          <Route path="appointments" element={<AppointmentsPage />} />
          <Route path="payments" element={<PaymentsPage />} />
          <Route path="salary" element={<SalaryPage />} />
          <Route path="doctors" element={<DoctorsPage />} />
          <Route path="patients" element={<PatientsPage />} />
          <Route path="profile" element={<ProfilePage />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  )
}

export default App
