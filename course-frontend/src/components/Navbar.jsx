import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Navbar() {
  const { user, logout } = useAuth()

  return (
    <nav style={{ padding: '12px 24px', borderBottom: '1px solid #eee', display: 'flex', gap: '16px' }}>
      <Link to="/">Home</Link>
      <Link to="/courses">Courses</Link>
      {user ? (
        <>
          <Link to="/my-orders">My Orders</Link>
          <Link to="/my-courses">My Courses</Link>
          {user.role === 'ADMIN' && <Link to="/admin/orders" className="text-sm text-orange-500 hover:text-orange-600 transition font-semibold">Admin</Link>}
          <button onClick={logout}>Logout</button>
        </>
      ) : (
        <>
          <Link to="/login">Login</Link>
          <Link to="/register">Register</Link>
        </>
      )}
    </nav>
  )
}