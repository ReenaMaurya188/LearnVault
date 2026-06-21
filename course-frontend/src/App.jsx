import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import ProtectedRoute from './components/ProtectedRoute'
import AdminRoute from './components/AdminRoute'
import Navbar from './components/Navbar'

import Home from './pages/Home'
import Courses from './pages/Courses'
import CourseDetail from './pages/CourseDetail'
import Login from './pages/Login'
import Register from './pages/Register'
import Checkout from './pages/Checkout'
import UploadProof from './pages/UploadProof'
import MyOrders from './pages/MyOrders'
import MyCourses from './pages/MyCourses'
import AdminOrders from './pages/AdminOrders'
import AdminLogin from './pages/AdminLogin'

import About from './pages/About'
import FAQ from './pages/FAQ'
import Terms from './pages/Terms'
import Privacy from './pages/Privacy'

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Navbar />
        <Routes>
          {/* Public routes */}
          <Route path="/" element={<Home />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/courses/:slug" element={<CourseDetail />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          

          <Route path="/about" element={<About />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/privacy" element={<Privacy />} />

          {/* Protected routes */}
          <Route path="/checkout/:courseId" element={
            <ProtectedRoute><Checkout /></ProtectedRoute>
          }/>
          <Route path="/upload-proof/:orderId" element={
            <ProtectedRoute><UploadProof /></ProtectedRoute>
          }/>
          <Route path="/my-orders" element={
            <ProtectedRoute><MyOrders /></ProtectedRoute>
          }/>
          <Route path="/my-courses" element={
            <ProtectedRoute><MyCourses /></ProtectedRoute>
          }/>

          {/* Admin login - public */}
          <Route path="/admin/login" element={<AdminLogin />} />

          {/* Admin dashboard - admin only */}
          <Route path="/admin/orders" element={
          <AdminRoute><AdminOrders /></AdminRoute>
          } />

          {/* Admin only */}
          <Route path="/admin/orders" element={
            <AdminRoute><AdminOrders /></AdminRoute>
          }/>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}