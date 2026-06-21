export default function Terms() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold text-gray-800 mb-2">Terms of Service</h1>
      <p className="text-gray-400 text-sm mb-10">Last updated: April 2025</p>

      <div className="space-y-8 text-gray-600 leading-relaxed">

        <section>
          <h2 className="text-xl font-bold text-gray-800 mb-3">1. Acceptance</h2>
          <p>
            By accessing or purchasing a course on LearnVault, you agree to these
            Terms of Service. If you do not agree, please do not use our platform.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-800 mb-3">2. Payment & Verification</h2>
          <p>
            All payments are made manually via UPI or bank transfer. After payment,
            you must upload your payment proof including your UTR number and screenshot.
            Course access is granted only after manual verification, which takes up to 24 hours.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-800 mb-3">3. Refund Policy</h2>
          <p>
            If you are not satisfied with a course, contact us within 7 days of
            approval for a refund. Refunds are processed manually within 3-5 business days.
            Refunds will not be issued after 7 days of course access.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-800 mb-3">4. Course Access</h2>
          <p>
            Once approved, you receive lifetime access to the course content.
            You may not share, resell, or redistribute course content.
            Violation of this may result in immediate revocation of access.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-800 mb-3">5. Acceptable Use</h2>
          <p>
            You agree not to misuse the platform, submit fraudulent payment proofs,
            or attempt to gain unauthorized access to courses. Any fraudulent activity
            will result in permanent account suspension.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-gray-800 mb-3">6. Contact</h2>
          <p>
            For any questions about these terms, contact us at{' '}
            <a href="mailto:support@learnvault.in" className="text-indigo-600 hover:underline">
              support@learnvault.in
            </a>
          </p>
        </section>

      </div>
    </div>
  )
}