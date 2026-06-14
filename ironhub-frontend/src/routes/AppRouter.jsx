import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import useAuthStore from '../store/authStore'

import Landing       from '../pages/Landing'
import Login         from '../pages/Login'
import Signup        from '../pages/Signup'
import ForgotPassword from '../pages/ForgotPassword'
import MemberDashboard from '../pages/member/Dashboard'
import Workouts       from '../pages/member/Workouts'
import Exercises      from '../pages/member/Exercises'
import Nutrition      from '../pages/member/Nutrition'
import Supplements    from '../pages/member/Supplements'
import GymMap         from '../pages/member/GymMap'
import AdminDashboard from '../pages/admin/Dashboard'
import Members        from '../pages/admin/Members'
import Payments       from '../pages/admin/Payments'
import Attendance     from '../pages/admin/Attendance'
import Analytics      from '../pages/admin/Analytics'
import LocationSettings from '../pages/admin/LocationSettings'
import Layout         from '../components/layout/Layout'

function ProtectedRoute({ children }) {
  const token = useAuthStore((s) => s.token)
  return token ? children : <Navigate to="/login" />
}

function AdminRoute({ children }) {
  const user = useAuthStore((s) => s.user)
  return user?.role === 'admin' ? children : <Navigate to="/dashboard" />
}

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Toaster position="top-right" toastOptions={{
        style: { background: '#ffffff', color: '#0f172a', border: '1px solid #e2e8f0', borderRadius: '12px' }
      }}/>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />

        {/* Member routes */}
        <Route path="/dashboard" element={
          <ProtectedRoute>
            <Layout><MemberDashboard /></Layout>
          </ProtectedRoute>
        }/>
        <Route path="/workouts" element={
          <ProtectedRoute>
            <Layout><Workouts /></Layout>
          </ProtectedRoute>
        }/>
        <Route path="/exercises" element={
          <ProtectedRoute>
            <Layout><Exercises /></Layout>
          </ProtectedRoute>
        }/>
        <Route path="/nutrition" element={
          <ProtectedRoute>
            <Layout><Nutrition /></Layout>
          </ProtectedRoute>
        }/>
        <Route path="/supplements" element={
          <ProtectedRoute>
            <Layout><Supplements /></Layout>
          </ProtectedRoute>
        }/>
        <Route path="/map" element={
          <ProtectedRoute>
            <Layout><GymMap /></Layout>
          </ProtectedRoute>
        }/>

        {/* Admin routes */}
        <Route path="/admin" element={
          <ProtectedRoute><AdminRoute>
            <Layout><AdminDashboard /></Layout>
          </AdminRoute></ProtectedRoute>
        }/>
        <Route path="/admin/members" element={
          <ProtectedRoute><AdminRoute>
            <Layout><Members /></Layout>
          </AdminRoute></ProtectedRoute>
        }/>
        <Route path="/admin/payments" element={
          <ProtectedRoute><AdminRoute>
            <Layout><Payments /></Layout>
          </AdminRoute></ProtectedRoute>
        }/>
        <Route path="/admin/attendance" element={
          <ProtectedRoute><AdminRoute>
            <Layout><Attendance /></Layout>
          </AdminRoute></ProtectedRoute>
        }/>
        <Route path="/admin/analytics" element={
          <ProtectedRoute><AdminRoute>
            <Layout><Analytics /></Layout>
          </AdminRoute></ProtectedRoute>
        }/>
        <Route path="/admin/location" element={
          <ProtectedRoute><AdminRoute>
            <Layout><LocationSettings /></Layout>
          </AdminRoute></ProtectedRoute>
        }/>
      </Routes>
    </BrowserRouter>
  )
}