const handleCheckout = async () => {
  const res = await fetch(
    `http://localhost:8080/orders?courseId=${courseId}`,
    { method: "POST" }
  );

  const data = await res.json();

  navigate(`/upload-proof/${data.id}`);
};


import { useParams, useNavigate } from 'react-router-dom'
import { useState } from 'react'

const dummyOrders = {
  1: { courseName: 'React for Beginners', amount: 999 },
  2: { courseName: 'Spring Boot Masterclass', amount: 1299 },
  3: { courseName: 'Fullstack Web Development', amount: 1999 },
}

export default function Checkout() {
  const { courseId } = useParams()
  const navigate = useNavigate()
  const [agreed, setAgreed] = useState(false)

  const order = dummyOrders[courseId] || { courseName: 'Course', amount: 999 }

  return (
    <div className="max-w-2xl mx-auto px-4 py-12">

      {/* SLA Banner */}
      <div className="bg-indigo-50 border border-indigo-100 rounded-xl px-4 py-3 text-sm text-indigo-700 mb-8 flex items-center gap-2">
        <span>⏱</span>
        <span>Verification within 24 hours after proof submission.</span>
      </div>

      <h1 className="text-3xl font-bold text-gray-800 mb-2">Checkout</h1>
      <p className="text-gray-500 mb-8">Complete your payment to enroll in the course.</p>

      {/* Order Summary */}
      <div className="bg-white border border-gray-200 rounded-2xl p-6 mb-6">
        <h2 className="text-lg font-bold text-gray-800 mb-4">Order Summary</h2>
        <div className="flex justify-between items-center py-3 border-b border-gray-100">
          <span className="text-gray-600">{order.courseName}</span>
          <span className="font-bold text-gray-800">₹{order.amount}</span>
        </div>
        <div className="flex justify-between items-center pt-3">
          <span className="font-bold text-gray-800">Total</span>
          <span className="text-xl font-bold text-indigo-600">₹{order.amount}</span>
        </div>
      </div>

      {/* Payment Details */}
      <div className="bg-white border border-gray-200 rounded-2xl p-6 mb-6">
        <h2 className="text-lg font-bold text-gray-800 mb-4">Payment Details</h2>
        <p className="text-sm text-gray-500 mb-4">
          Transfer the exact amount to the following details:
        </p>
        <div className="space-y-3">
          <div className="flex justify-between bg-gray-50 rounded-xl px-4 py-3">
            <span className="text-sm text-gray-500">UPI ID</span>
            <span className="text-sm font-semibold text-gray-800 select-all">
              learnvault@upi
            </span>
          </div>
          <div className="flex justify-between bg-gray-50 rounded-xl px-4 py-3">
            <span className="text-sm text-gray-500">Account Name</span>
            <span className="text-sm font-semibold text-gray-800">LearnVault</span>
          </div>
          <div className="flex justify-between bg-gray-50 rounded-xl px-4 py-3">
            <span className="text-sm text-gray-500">Amount</span>
            <span className="text-sm font-semibold text-indigo-600">₹{order.amount}</span>
          </div>
        </div>

        <div className="mt-4 bg-yellow-50 border border-yellow-100 rounded-xl px-4 py-3 text-sm text-yellow-700">
          ⚠ Please transfer the exact amount. Do not round off.
        </div>
      </div>

      {/* Steps */}
      <div className="bg-white border border-gray-200 rounded-2xl p-6 mb-6">
        <h2 className="text-lg font-bold text-gray-800 mb-4">How it works</h2>
        <div className="space-y-3">
          {[
            'Transfer ₹' + order.amount + ' to the UPI ID above',
            'Click "I\'ve Paid" and upload your payment screenshot',
            'We verify your payment within 24 hours',
            'Course access is unlocked after approval',
          ].map((step, i) => (
            <div key={i} className="flex items-start gap-3 text-sm text-gray-600">
              <span className="bg-indigo-600 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs flex-shrink-0 mt-0.5">
                {i + 1}
              </span>
              {step}
            </div>
          ))}
        </div>
      </div>

      {/* Terms */}
      <div className="flex items-start gap-3 mb-6">
        <input
          type="checkbox"
          id="terms"
          checked={agreed}
          onChange={(e) => setAgreed(e.target.checked)}
          className="mt-1 accent-indigo-600"
        />
        <label htmlFor="terms" className="text-sm text-gray-500">
          I agree to the{' '}
          <a href="/terms" className="text-indigo-600 hover:underline">Terms of Service</a>
          {' '}and understand that course access is granted after manual payment verification.
        </label>
      </div>

      <button
        disabled={!agreed}
        onClick={() => navigate(`/upload-proof/${courseId}`)}
        className="w-full bg-indigo-600 text-white py-3 rounded-xl font-semibold hover:bg-indigo-700 transition disabled:opacity-40 disabled:cursor-not-allowed"
      >
        I've Paid — Upload Proof
      </button>

    </div>
  )
}