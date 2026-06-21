import { useState } from 'react'

const faqs = [
  {
    question: 'How do I pay for a course?',
    answer:
      'We accept UPI and bank transfers. After clicking Buy Now, you will see our UPI ID and bank details. Transfer the exact amount and upload your payment screenshot.',
  },
  {
    question: 'How long does verification take?',
    answer:
      'We verify all payments within 24 hours. You will receive an email once your payment is approved and course access is unlocked.',
  },
  {
    question: 'What if my payment is rejected?',
    answer:
      'If your payment could not be verified, we will email you the reason and next steps. Common reasons are incorrect UTR, wrong amount, or duplicate submission.',
  },
  {
    question: 'Can I get a refund?',
    answer:
      'Yes. If your payment was verified but you are not satisfied, contact us within 7 days for a manual refund. Refunds are processed within 3-5 business days.',
  },
  {
    question: 'How long do I have access to the course?',
    answer:
      'Lifetime access. Once your payment is approved, you can access the course forever at no extra cost.',
  },
  {
    question: 'What is a UTR number?',
    answer:
      'UTR stands for Unique Transaction Reference. It is a 12-digit number generated for every UPI or bank transfer. You can find it in your UPI app under transaction history.',
  },
  {
    question: 'I paid but did not get access. What do I do?',
    answer:
      'First check your email including spam folder. If verification is still pending after 24 hours, email us at support@learnvault.in with your UTR number and we will resolve it immediately.',
  },
  {
    question: 'Is my payment information safe?',
    answer:
      'Yes. We only store your UTR number and payment screenshot for verification purposes. We do not store any card or UPI credentials. All files are stored securely.',
  },
]

function FAQItem({ question, answer }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="border border-gray-200 rounded-2xl overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-6 py-4 text-left hover:bg-gray-50 transition"
      >
        <span className="font-medium text-gray-800">{question}</span>
        <span className={`text-indigo-500 text-xl transition-transform ${open ? 'rotate-45' : ''}`}>
          +
        </span>
      </button>
      {open && (
        <div className="px-6 pb-5 text-sm text-gray-500 leading-relaxed border-t border-gray-100">
          <p className="pt-4">{answer}</p>
        </div>
      )}
    </div>
  )
}

export default function FAQ() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">
          Frequently Asked Questions
        </h1>
        <p className="text-gray-500">
          Everything you need to know about LearnVault courses and payments.
        </p>
      </div>

      <div className="space-y-3 mb-12">
        {faqs.map((faq) => (
          <FAQItem key={faq.question} {...faq} />
        ))}
      </div>

      <div className="bg-indigo-50 rounded-2xl p-8 text-center">
        <h2 className="text-xl font-bold text-gray-800 mb-2">Still have questions?</h2>
        <p className="text-gray-500 text-sm mb-4">
          We are happy to help. Send us an email and we will get back to you.
        </p>
        
          href="mailto:support@learnvault.in"
          className="inline-block bg-indigo-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-indigo-700 transition text-sm"
        <a>
          Email us at support@learnvault.in
        </a>
      </div>
    </div>
  )
}