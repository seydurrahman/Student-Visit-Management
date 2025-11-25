import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/layout/NavBar'


// Pages
import AdminLogin from './pages/admin/AdminLogin'
import Dashboard from './pages/admin/Dashboard'
import VisitForm from './pages/student/VisitForm'
import OTPVerification from './pages/student/OTPVerification'
import TicketPage from './pages/student/TicketPage'
import VisitList from './pages/student/VisitList'
import VisitDetails from './pages/student/VisitDetails'
import NotFound from './pages/NotFound'

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<VisitForm />} />
          <Route path="/verify-otp" element={<OTPVerification />} />
          <Route path="/ticket" element={<TicketPage />} />
          <Route path="/visits" element={<VisitList />} />
          <Route path="/visit/:id" element={<VisitDetails />} />
          
          {/* Admin Routes */}
          <Route path="/admin" element={<AdminLogin />} />
          <Route path="/admin/dashboard" element={<Dashboard />} />
          
          {/* 404 Route */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </Router>
  )
}

export default App