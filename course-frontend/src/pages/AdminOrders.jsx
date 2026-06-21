import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import api from '../api/axiosInstance'

export default function AdminOrders() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('PENDING')
  const [rejectReason, setRejectReason] = useState({})
  const [actionLoading, setActionLoading] = useState({})
  const [message, setMessage] = useState('')

  const fetchOrders = () => {
    setLoading(true)
    api.get(`/admin/orders?status=${statusFilter}`)
      .then((res) => setOrders(res.data))
      .catch(() => setError('Failed to load orders.'))
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    fetchOrders()
  }, [statusFilter])

  const handleApprove = async (orderId) => {
    setActionLoading({ ...actionLoading, [orderId]: 'approving' })
    try {
      await api.post(`/admin/orders/${orderId}/approve`)
      setMessage(`Order #${orderId} approved successfully!`)
      fetchOrders()
    } catch (err) {
      setMessage(`Failed to approve order #${orderId}`)
    } finally {
      setActionLoading({ ...actionLoading, [orderId]: null })
    }
  }

  const handleReject = async (orderId) => {
    if (!rejectReason[orderId]) {
      alert('Please enter a rejection reason.')
      return
    }
    setActionLoading({ ...actionLoading, [orderId]: 'rejecting' })
    try {
      await api.post(`/admin/orders/${orderId}/reject`, {
        reason: rejectReason[orderId]
      })
      setMessage(`Order #${orderId} rejected.`)
      fetchOrders()
    } catch (err) {
      setMessage(`Failed to reject order #${orderId}`)
    } finally {
      setActionLoading({ ...actionLoading, [orderId]: null })
    }
  }

  const handleLogout = () => {
    logout()
    navigate('/admin/login')
  }

  const filtered = orders.filter(o =>
    o.userEmail?.toLowerCase().includes(search.toLowerCase()) ||
    o.utr?.includes(search) ||
    String(o.id).includes(search)
  )

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Admin Navbar */}
      <nav className="bg-gray-900 text-white px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
            <span className="text-sm">🔐</span>
          </div>
          <div>
            <p className="font-bold text-sm">LearnVault Admin</p>
            <p className="text-xs text-gray-400">{user?.email}</p>
          </div>
        </div>
        <button
          onClick={handleLogout}
          className="bg-gray-700 text-white text-sm px-4 py-2 rounded-lg hover:bg-gray-600 transition"
        >
          Logout
        </button>
      </nav>

      <div className="max-w-7xl mx-auto px-4 py-8">

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800">Order Management</h1>
          <p className="text-gray-500 mt-1">
            Review and verify payment proofs from students.
          </p>
        </div>

        {/* Success/Error Message */}
        {message && (
          <div className="bg-green-50 text-green-600 text-sm px-4 py-3 rounded-xl mb-6 flex items-center justify-between">
            <span>{message}</span>
            <button onClick={() => setMessage('')} className="text-green-400 hover:text-green-600">✕</button>
          </div>
        )}

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {['PENDING', 'APPROVED', 'REJECTED', 'CANCELLED'].map((s) => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className={`p-4 rounded-2xl border text-left transition ${
                statusFilter === s
                  ? 'bg-indigo-600 text-white border-indigo-600'
                  : 'bg-white border-gray-200 hover:border-indigo-300'
              }`}
            >
              <p className={`text-xs font-medium mb-1 ${statusFilter === s ? 'text-indigo-200' : 'text-gray-400'}`}>
                {s}
              </p>
              <p className={`text-2xl font-bold ${statusFilter === s ? 'text-white' : 'text-gray-800'}`}>
                {orders.filter(o => o.status === s).length}
              </p>
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="mb-6">
          <input
            type="text"
            placeholder="Search by email, UTR or order ID..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border border-gray-200 rounded-xl px-4 py-2.5 text-sm w-full md:w-96 focus:outline-none focus:ring-2 focus:ring-indigo-300 bg-white"
          />
        </div>

        {/* Orders */}
        {loading ? (
          <div className="text-center py-20 text-gray-400">Loading orders...</div>
        ) : error ? (
          <div className="text-center py-20 text-red-500">{error}</div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20 text-gray-400">
            No {statusFilter.toLowerCase()} orders found.
          </div>
        ) : (
          <div className="space-y-6">
            {filtered.map((order) => (
              <div
                key={order.id}
                className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm"
              >
                {/* Order Header */}
                <div className="flex items-center justify-between mb-4 pb-4 border-b border-gray-100">
                  <div>
                    <span className="text-xs text-gray-400">Order ID</span>
                    <p className="font-bold text-gray-800">#{order.id}</p>
                  </div>
                  <span className={`text-xs font-semibold px-3 py-1.5 rounded-full ${
                    order.status === 'PENDING' ? 'bg-yellow-50 text-yellow-600' :
                    order.status === 'APPROVED' ? 'bg-green-50 text-green-600' :
                    order.status === 'REJECTED' ? 'bg-red-50 text-red-600' :
                    'bg-gray-50 text-gray-500'
                  }`}>
                    {order.status}
                  </span>
                </div>

                {/* Order Details Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                  <div>
                    <p className="text-xs text-gray-400 mb-1">Student Email</p>
                    <p className="text-sm font-medium text-gray-800">{order.userEmail}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 mb-1">Student Name</p>
                    <p className="text-sm font-medium text-gray-800">{order.userName}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 mb-1">Course</p>
                    <p className="text-sm font-medium text-gray-800">{order.courseName}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 mb-1">Amount</p>
                    <p className="text-sm font-bold text-indigo-600">₹{order.amount}</p>
                  </div>
                </div>

                {/* Payment Proof Details */}
                {order.utr && (
                  <div className="bg-gray-50 rounded-xl p-4 mb-4">
                    <p className="text-xs font-semibold text-gray-500 uppercase mb-3">
                      Payment Proof
                    </p>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div>
                        <p className="text-xs text-gray-400 mb-1">UTR Number</p>
                        <p className="text-sm font-mono font-bold text-gray-800">
                          {order.utr}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-400 mb-1">Payer Name</p>
                        <p className="text-sm font-medium text-gray-800">
                          {order.payerName}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-400 mb-1">Amount Paid</p>
                        <p className={`text-sm font-bold ${
                          order.paidAmount === order.amount
                            ? 'text-green-600'
                            : 'text-red-500'
                        }`}>
                          ₹{order.paidAmount}
                          {order.paidAmount !== order.amount && ' ⚠ Mismatch'}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-400 mb-1">Paid At</p>
                        <p className="text-sm font-medium text-gray-800">
                          {order.paidAt
                            ? new Date(order.paidAt).toLocaleString()
                            : 'N/A'}
                        </p>
                      </div>
                    </div>
                    {order.fileUrl && (
                      <div className="mt-3">
                        
                          href={`http://localhost:8080/files/${order.fileUrl}`}
                          target="_blank"
                          rel="noreferrer"
                          className="text-sm text-indigo-600 hover:underline flex items-center gap-1"
                        <a>
                          📎 View Payment Screenshot
                        </a>
                      </div>
                    )}
                  </div>
                )}

                {/* No proof yet */}
                {!order.utr && order.status === 'PENDING' && (
                  <div className="bg-yellow-50 rounded-xl px-4 py-3 mb-4 text-sm text-yellow-600">
                    ⏳ Student has not uploaded payment proof yet.
                  </div>
                )}

                {/* Approve / Reject Actions */}
                {order.status === 'PENDING' && order.utr && (
                  <div className="border-t border-gray-100 pt-4 flex flex-col md:flex-row gap-3">
                    <button
                      onClick={() => handleApprove(order.id)}
                      disabled={actionLoading[order.id]}
                      className="bg-green-500 text-white px-6 py-2.5 rounded-xl text-sm font-semibold hover:bg-green-600 transition disabled:opacity-60"
                    >
                      {actionLoading[order.id] === 'approving'
                        ? 'Approving...'
                        : '✓ Approve Order'}
                    </button>
                    <input
                      type="text"
                      placeholder="Enter rejection reason..."
                      value={rejectReason[order.id] || ''}
                      onChange={(e) => setRejectReason({
                        ...rejectReason,
                        [order.id]: e.target.value
                      })}
                      className="border border-gray-200 rounded-xl px-4 py-2 text-sm flex-1 focus:outline-none focus:ring-2 focus:ring-red-200"
                    />
                    <button
                      onClick={() => handleReject(order.id)}
                      disabled={actionLoading[order.id]}
                      className="bg-red-500 text-white px-6 py-2.5 rounded-xl text-sm font-semibold hover:bg-red-600 transition disabled:opacity-60"
                    >
                      {actionLoading[order.id] === 'rejecting'
                        ? 'Rejecting...'
                        : '✕ Reject Order'}
                    </button>
                  </div>
                )}

              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}