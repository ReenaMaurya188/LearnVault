import { useParams, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const dummyCourses = {
  'react-for-beginners': {
    id: 1,
    slug: 'react-for-beginners',
    title: 'React for Beginners',
    description: 'Learn React from scratch with hands-on projects and real world examples.',
    price: 999,
    level: 'Beginner',
    duration: '8 hours',
    outcomes: [
      'Build real world React applications',
      'Understand components, props and state',
      'Work with React Router and Axios',
      'Manage global state with Context API',
    ],
    syllabus: [
      'Introduction to React and JSX',
      'Components and Props',
      'State and useState Hook',
      'useEffect and API calls',
      'React Router DOM',
      'Context API',
      'Final Project',
    ],
    prerequisites: 'Basic knowledge of HTML, CSS and JavaScript.',
  },
  'spring-boot-masterclass': {
    id: 2,
    slug: 'spring-boot-masterclass',
    title: 'Spring Boot Masterclass',
    description: 'Build production-ready REST APIs with Spring Boot and PostgreSQL.',
    price: 1299,
    level: 'Intermediate',
    duration: '12 hours',
    outcomes: [
      'Build REST APIs with Spring Boot',
      'Work with JPA and PostgreSQL',
      'Implement JWT authentication',
      'Deploy to cloud platforms',
    ],
    syllabus: [
      'Spring Boot Setup and Architecture',
      'REST Controllers and Services',
      'Spring Data JPA',
      'PostgreSQL Integration',
      'Spring Security and JWT',
      'Exception Handling',
      'Deployment on Render',
    ],
    prerequisites: 'Basic Java knowledge required.',
  },
  'fullstack-web-development': {
    id: 3,
    title: 'Fullstack Web Development',
    description: 'Master both frontend and backend development end to end.',
    price: 1999,
    level: 'Advanced',
    duration: '20 hours',
    outcomes: [
      'Build complete fullstack applications',
      'Connect React frontend to Spring Boot backend',
      'Handle authentication end to end',
      'Deploy fullstack apps for free',
    ],
    syllabus: [
      'React Advanced Patterns',
      'Spring Boot REST APIs',
      'Database Design',
      'Auth with JWT',
      'File Uploads',
      'Deployment on Vercel and Render',
      'Capstone Project',
    ],
    prerequisites: 'Knowledge of React and Java basics.',
  },
}

const levelColors = {
  Beginner: 'bg-green-50 text-green-600',
  Intermediate: 'bg-yellow-50 text-yellow-600',
  Advanced: 'bg-red-50 text-red-600',
}

export default function CourseDetail() {
  const { slug } = useParams()
  const { user } = useAuth()
  const navigate = useNavigate()

  const course = dummyCourses[slug]

  if (!course) return (
    <div className="text-center py-20 text-gray-400">Course not found.</div>
  )

  const handleBuyNow = () => {
    if (!user) {
      navigate('/login')
      return
    }
    navigate(`/checkout/${course.id}`)
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">

      {/* Header */}
      <div className="mb-10">
        <div className="flex items-center gap-3 mb-4">
          <span className={`text-xs font-semibold px-3 py-1 rounded-full ${levelColors[course.level]}`}>
            {course.level}
          </span>
          <span className="text-xs text-gray-400">{course.duration}</span>
        </div>
        <h1 className="text-4xl font-bold text-gray-800 mb-3">{course.title}</h1>
        <p className="text-gray-500 text-lg">{course.description}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

        {/* Left */}
        <div className="md:col-span-2 space-y-10">

          {/* Outcomes */}
          <div>
            <h2 className="text-xl font-bold text-gray-800 mb-4">What you'll learn</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {course.outcomes.map((item, i) => (
                <div key={i} className="flex items-start gap-2 text-sm text-gray-600">
                  <span className="text-indigo-500 font-bold mt-0.5">✓</span>
                  {item}
                </div>
              ))}
            </div>
          </div>

          {/* Syllabus */}
          <div>
            <h2 className="text-xl font-bold text-gray-800 mb-4">Syllabus</h2>
            <div className="space-y-2">
              {course.syllabus.map((item, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 bg-gray-50 rounded-xl px-4 py-3 text-sm text-gray-700"
                >
                  <span className="text-indigo-400 font-mono font-bold">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  {item}
                </div>
              ))}
            </div>
          </div>

          {/* Prerequisites */}
          <div>
            <h2 className="text-xl font-bold text-gray-800 mb-4">Prerequisites</h2>
            <p className="text-gray-500 text-sm bg-yellow-50 border border-yellow-100 rounded-xl px-4 py-3">
              {course.prerequisites}
            </p>
          </div>

        </div>

        {/* Right — Buy Card */}
        <div>
          <div className="border border-gray-200 rounded-2xl p-6 sticky top-24 shadow-sm bg-white">
            <p className="text-3xl font-bold text-indigo-600 mb-1">₹{course.price}</p>
            <p className="text-xs text-gray-400 mb-6">One-time payment · Lifetime access</p>

            <button
              onClick={handleBuyNow}
              className="w-full bg-indigo-600 text-white py-3 rounded-xl font-semibold hover:bg-indigo-700 transition"
            >
              Buy Now
            </button>

            <div className="mt-6 space-y-2 text-sm text-gray-500 border-t border-gray-100 pt-4">
              <p>✓ Lifetime access</p>
              <p>✓ Certificate on completion</p>
              <p>✓ Verification within 24 hours</p>
              <p>✓ Email support included</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}