const dummyOrders = [
  {
    id: 1,
    courseName: 'React for Beginners',
    amount: 999,
    status: 'APPROVED',
    createdAt: '2025-04-20',
  },
  {
    id: 2,
    courseName: 'Spring Boot Masterclass',
    amount: 1299,
    status: 'PENDING',
    createdAt: '2025-04-23',
  },
  {
    id: 3,
    courseName: 'Fullstack Web Development',
    amount: 1999,
    status: 'REJECTED',
    createdAt: '2025-04-18',
  },
]

const statusStyles = {
  PENDING: 'bg-yellow-50 text-yellow-600',
  APPROVED: 'bg-green-50 text-green-600',
  REJECTED: 'bg-red-50 text-red-600',
}

export default function MyOrders() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-gray-800 mb-2">My Orders</h1>
      <p className="text-gray-500 mb-8">Track the status of your course purchases.</p>

      <div className="space-y-4">
        {dummyOrders.map((order) => (
          <div
            key={order.id}
            className="bg-white border border-gray-200 rounded-2xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-4"
          >
            <div>
              <p className="font-bold text-gray-800 text-lg">{order.courseName}</p>
              <p className="text-sm text-gray-400 mt-1">Ordered on {order.createdAt}</p>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-indigo-600 font-bold text-lg">₹{order.amount}</span>
              <span className={`text-xs font-semibold px-3 py-1.5 rounded-full ${statusStyles[order.status]}`}>
                {order.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}