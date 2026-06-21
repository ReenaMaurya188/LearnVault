import { Link } from 'react-router-dom'

const topCourses = [
  {
    slug: 'react-for-beginners',
    title: 'React for Beginners',
    description: 'Learn React from scratch with hands-on projects.',
    price: 999,
    level: 'Beginner',
    duration: '8 hours',
  },
  {
    slug: 'spring-boot-masterclass',
    title: 'Spring Boot Masterclass',
    description: 'Build production-ready REST APIs with Spring Boot.',
    price: 1299,
    level: 'Intermediate',
    duration: '12 hours',
  },
  {
    slug: 'fullstack-web-development',
    title: 'Fullstack Web Development',
    description: 'Master both frontend and backend development.',
    price: 1999,
    level: 'Advanced',
    duration: '20 hours',
  },
]

const testimonials = [
  { name: 'Rahul M.', text: 'LearnVault courses are top notch. Got a job in 3 months!', role: 'Software Engineer' },
  { name: 'Priya S.', text: 'The Spring Boot course is the best I have found online.', role: 'Backend Developer' },
  { name: 'Aman K.', text: 'Very affordable and high quality. Highly recommend!', role: 'Fullstack Developer' },
]

export default function Home() {
  return (
    <div className="bg-white">

      {/* Hero */}
      <section className="bg-linear-to-br from-indigo-50 to-white py-20 px-4 text-center">
        <h1 className="text-5xl font-bold text-gray-900 mb-4">
          Learn. Build. <span className="text-indigo-600">Grow.</span>
        </h1>
        <p className="text-lg text-gray-500 mb-8 max-w-xl mx-auto">
          Affordable, practical courses taught by real developers. Pay once, learn forever.
        </p>
        <Link
          to="/courses"
          className="bg-indigo-600 text-white px-8 py-3 rounded-xl text-lg font-semibold hover:bg-indigo-700 transition"
        >
          Explore Courses
        </Link>
      </section>

      {/* Top Courses */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">Top Courses</h2>
        <p className="text-gray-500 mb-8">Handpicked courses to get you job-ready fast.</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {topCourses.map((course) => (
            <div key={course.slug} className="border border-gray-200 rounded-2xl p-6 hover:shadow-md transition">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full">
                  {course.level}
                </span>
                <span className="text-xs text-gray-400">{course.duration}</span>
              </div>
              <h3 className="text-lg font-bold text-gray-800 mb-2">{course.title}</h3>
              <p className="text-sm text-gray-500 mb-4">{course.description}</p>
              <div className="flex items-center justify-between">
                <span className="text-indigo-600 font-bold text-lg">₹{course.price}</span>
                <Link
                  to={`/courses/${course.slug}`}
                  className="text-sm bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition"
                >
                  View Course
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-indigo-50 py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">What Students Say</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div key={t.name} className="bg-white rounded-2xl p-6 shadow-sm">
                <p className="text-gray-600 mb-4 italic">"{t.text}"</p>
                <p className="font-bold text-gray-800">{t.name}</p>
                <p className="text-sm text-indigo-500">{t.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-100 py-8 px-4 text-center text-sm text-gray-400">
        <p>© 2025 LearnVault. All rights reserved.</p>
        <div className="flex justify-center gap-6 mt-2">
          <Link to="/terms" className="hover:text-indigo-500">Terms</Link>
          <Link to="/privacy" className="hover:text-indigo-500">Privacy</Link>
          <Link to="/faq" className="hover:text-indigo-500">FAQ</Link>
          <Link to="/about" className="hover:text-indigo-500">About</Link>
        </div>
      </footer>

    </div>
  )
}