export default function Privacy() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold text-gray-800 mb-2">Privacy Policy</h1>
      <p className="text-gray-400 text-sm mb-10">Last updated: April 2025</p>

      <div className="space-y-8 text-gray-600 leading-relaxed">

        <section>
          <h2 className="text-xl font-bold text-gray-800 mb-3">1. What we collect</h2>
          <p>We collect only what is necessary to provide our service:</p>
          <ul className="list-disc list-inside mt-2 space-y-1 text-sm">
            <li>First name, last name and email address (for your account)</li>
            <li>Password (stored as a secure hash — never in plain text)</li>
            <li>Payer name, UTR number and payment screenshot (for verification)</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-800 mb-3">2. What we do not collect</h2>
          <p>We never collect:</p>
          <ul className="list-disc list-inside mt-2 space-y-1 text-sm">
            <li>Card numbers or UPI credentials</li>
            <li>Date of birth, PAN or Aadhaar</li>
            <li>Any information not required for course enrollment</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-800 mb-3">3. How we use your data</h2>
          <p>
            Your data is used solely to verify payments, deliver course access,
            and send important notifications about your order. We do not sell or
            share your data with any third parties.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-800 mb-3">4. Data retention</h2>
          <p>
            Payment proofs and order data are retained for 6 months for accounting
            purposes. After that, they are permanently deleted. You can request
            deletion of your account data at any time by contacting us.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-800 mb-3">5. Security</h2>
          <p>
            All data is stored securely. Passwords are hashed using BCrypt.
            Payment screenshots are stored in private cloud storage and are only
            accessible to authorized admins during verification.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-800 mb-3">6. Contact</h2>
          <p>
            For any privacy concerns or data deletion requests, contact us at{' '}
            <a href="mailto:support@learnvault.in" className="text-indigo-600 hover:underline">
              support@learnvault.in
            </a>
          </p>
        </section>

      </div>
    </div>
  )
}