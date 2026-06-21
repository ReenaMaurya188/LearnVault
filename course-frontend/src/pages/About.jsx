export default function About() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16">

      {/* Hero */}
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">About LearnVault</h1>
        <p className="text-gray-500 text-lg max-w-2xl mx-auto">
          We are a small team of developers passionate about making quality tech education affordable for everyone.
        </p>
      </div>

      {/* Story */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Our Story</h2>
          <p className="text-gray-500 leading-relaxed mb-4">
            LearnVault started with a simple idea — great tech courses should not cost a fortune.
            We noticed that most quality courses were either too expensive or too theoretical.
          </p>
          <p className="text-gray-500 leading-relaxed">
            So we built LearnVault — a platform where real developers teach real skills
            at prices that are fair for everyone, especially students in India.
          </p>
        </div>
        <div className="space-y-4">
          {[
            { number: '10+', label: 'Courses Available' },
            { number: '500+', label: 'Students Enrolled' },
            { number: '24hrs', label: 'Verification Time' },
            { number: '4.8★', label: 'Average Rating' },
          ].map((stat) => (
            <div
              key={stat.label}
              className="bg-indigo-50 rounded-2xl px-6 py-4 flex items-center justify-between"
            >
              <span className="text-gray-600 font-medium">{stat.label}</span>
              <span className="text-indigo-600 font-bold text-xl">{stat.number}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Values */}
      <div className="mb-16">
        <h2 className="text-2xl font-bold text-gray-800 mb-8 text-center">What we believe in</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              icon: '💡',
              title: 'Practical Learning',
              desc: 'Every course is built around real projects, not just theory.',
            },
            {
              icon: '💰',
              title: 'Affordable Pricing',
              desc: 'Courses priced fairly so every student can access them.',
            },
            {
              icon: '🤝',
              title: 'Personal Support',
              desc: 'We reply to every support email personally within 24 hours.',
            },
          ].map((v) => (
            <div
              key={v.title}
              className="bg-white border border-gray-200 rounded-2xl p-6 text-center"
            >
              <div className="text-4xl mb-4">{v.icon}</div>
              <h3 className="font-bold text-gray-800 mb-2">{v.title}</h3>
              <p className="text-sm text-gray-500">{v.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Contact */}
      <div className="bg-indigo-50 rounded-2xl p-8 text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Get in touch</h2>
        <p className="text-gray-500 mb-4">
          Have questions? We'd love to hear from you.
        </p>
        
          href="mailto:support@learnvault.in"
          className="inline-block bg-indigo-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-indigo-700 transition"
        <a>
          support@learnvault.in
        </a>
        <p className="text-xs text-gray-400 mt-4">
          Payment verification takes up to 24 hours after proof submission.
        </p>
      </div>

    </div>
  )
}