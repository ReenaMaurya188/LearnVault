import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'

export default function UploadProof() {
  const { orderId } = useParams()
  const [utr, setUtr] = useState('')
  const [payerName, setPayerName] = useState('')
  const [amountPaid, setAmountPaid] = useState('')
  const [paidAt, setPaidAt] = useState('')
  const [file, setFile] = useState(null)
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')

  const handleFile = (e) => {
    const f = e.target.files[0]
    if (!f) return
    const allowed = ['image/png', 'image/jpeg', 'application/pdf']
    if (!allowed.includes(f.type)) {
      setError('Only PNG, JPG or PDF files are allowed.')
      return
    }
    if (f.size > 10 * 1024 * 1024) {
      setError('File size must be under 10MB.')
      return
    }
    setError('')
    setFile(f)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!file) {
      setError('Please upload your payment screenshot.')
      return
    }
    setLoading(true)
    setError('')
    setTimeout(() => {
      setLoading(false)
      setSuccess(true)
    }, 1500)
  }

  if (success) {
    return (
      <div className="max-w-md mx-auto px-4 py-20 text-center">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <span className="text-3xl">✓</span>
        </div>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Proof Submitted!</h2>
        <p className="text-gray-500 mb-6">
          Your payment proof has been submitted. We'll verify it and
          send you an email within 24 hours.
        </p>
        <Link
          to="/my-orders"
          className="inline-block bg-indigo-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-indigo-700 transition"
        >
          View My Orders
        </Link>
      </div>
    )
  }

  return (
    <div className="max-w-xl mx-auto px-4 py-12">

      <div className="bg-indigo-50 border border-indigo-100 rounded-xl px-4 py-3 text-sm text-indigo-700 mb-8 flex items-center gap-2">
        <span>⏱</span>
        <span>We verify all payments within 24 hours.</span>
      </div>

      <h1 className="text-3xl font-bold text-gray-800 mb-2">Upload Payment Proof</h1>
      <p className="text-gray-500 mb-8">
        Fill in the details from your payment receipt and upload a screenshot.
      </p>

      {error && (
        <div className="bg-red-50 text-red-500 text-sm px-4 py-3 rounded-xl mb-6">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">

        <div>
          <label className="text-sm font-medium text-gray-700 block mb-1">
            UTR / Transaction ID <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={utr}
            onChange={(e) => setUtr(e.target.value)}
            required
            placeholder="e.g. 426789123456"
            className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
          />
          <p className="text-xs text-gray-400 mt-1">
            Found in your UPI app transaction history
          </p>
        </div>

        <div>
          <label className="text-sm font-medium text-gray-700 block mb-1">
            Payer Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={payerName}
            onChange={(e) => setPayerName(e.target.value)}
            required
            placeholder="Name as shown on receipt"
            className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
          />
        </div>

        <div>
          <label className="text-sm font-medium text-gray-700 block mb-1">
            Amount Paid (₹) <span className="text-red-500">*</span>
          </label>
          <input
            type="number"
            value={amountPaid}
            onChange={(e) => setAmountPaid(e.target.value)}
            required
            placeholder="e.g. 999"
            className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
          />
        </div>

        <div>
          <label className="text-sm font-medium text-gray-700 block mb-1">
            Payment Date & Time <span className="text-red-500">*</span>
          </label>
          <input
            type="datetime-local"
            value={paidAt}
            onChange={(e) => setPaidAt(e.target.value)}
            required
            className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
          />
        </div>

        <div>
          <label className="text-sm font-medium text-gray-700 block mb-1">
            Payment Screenshot <span className="text-red-500">*</span>
          </label>
          <div className="border-2 border-dashed border-gray-200 rounded-xl p-6 text-center hover:border-indigo-300 transition">
            <input
              type="file"
              accept=".png,.jpg,.jpeg,.pdf"
              onChange={handleFile}
              className="hidden"
              id="file-upload"
            />
            <label htmlFor="file-upload" className="cursor-pointer">
              {file ? (
                <div>
                  <p className="text-sm font-medium text-indigo-600">{file.name}</p>
                  <p className="text-xs text-gray-400 mt-1">Click to change file</p>
                </div>
              ) : (
                <div>
                  <p className="text-sm text-gray-500">Click to upload screenshot</p>
                  <p className="text-xs text-gray-400 mt-1">PNG, JPG or PDF · Max 10MB</p>
                </div>
              )}
            </label>
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-indigo-600 text-white py-3 rounded-xl font-semibold hover:bg-indigo-700 transition disabled:opacity-60"
        >
          {loading ? 'Submitting...' : 'Submit Payment Proof'}
        </button>

      </form>
    </div>
  )
}