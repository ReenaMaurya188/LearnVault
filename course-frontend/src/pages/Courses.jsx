import { useState } from 'react'
import { Link } from 'react-router-dom'

const dummyCourses = [
  {
    id: 1,
    slug: 'react-for-beginners',
    title: 'React for Beginners',
    description: 'Learn React from scratch with hands-on projects and real world examples.',
    price: 999,
    level: 'Beginner',
    duration: '8 hours',
  },
  {
    id: 2,
    slug: 'spring-boot-masterclass',
    title: 'Spring Boot Masterclass',
    description: 'Build production-ready REST APIs with Spring Boot and PostgreSQL.',
    price: 1299,
    level: 'Intermediate',
    duration: '12 hours',
  },
  {
    id: 3,
    slug: 'fullstack-web-development',
    title: 'Fullstack Web Development',
    description: 'Master both frontend and backend development end to end.',
    price: 1999,
    level: 'Advanced',
    duration: '20 hours',
  },
  {
    id: 4,
    slug: 'javascript-essentials',
    title: 'JavaScript Essentials',
    description: 'Master the fundamentals of JavaScript including ES6+ features.',
    price: 799,
    level: 'Beginner',
    duration: '6 hours',
  },
  {
    id: 5,
    slug: 'nodejs-backend',
    title: 'Node.js Backend Development',
    description: 'Build scalable backend services using Node.js and Express.',
    price: 1199,
    level: 'Intermediate',
    duration: '10 hours',
  },
  {
    id: 6,
    slug: 'system-design',
    title: 'System Design for Interviews',
    description: 'Crack system design interviews at top tech companies.',
    price: 1499,
    level: 'Advanced',
    duration: '15 hours',
  },
]

const levels = ['All', 'Beginner', 'Intermediate', 'Advanced']

const levelColors = {
  Beginner: 'bg-green-50 text-green-600',
  Intermediate: 'bg-yellow-50 text-yellow-600',
  Advanced: 'bg-red-50 text-red-600',
}

export default function Courses() {
  const [selectedLevel, setSelectedLevel] = useState('All')
  const [search, setSearch] = useState('')

  const filtered = dummyCourses.filter((c) => {
    const matchLevel = selectedLevel === 'All' || c.level === selectedLevel
    const matchSearch = c.title.toLowerCase().includes(search.toLowerCase())
    return matchLevel && matchSearch
  })

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-2">All Courses</h1>
        <p className="text-gray-500">Find the right course for your goals.</p>
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <input
          type="text"
          placeholder="Search courses..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border border-gray-200 rounded-xl px-4 py-2.5 text-sm w-full md:w-72 focus:outline-none focus:ring-2 focus:ring-indigo-300"
        />
        <div className="flex gap-2 flex-wrap">
          {levels.map((level) => (
            <button
              key={level}
              onClick={() => setSelectedLevel(level)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition ${
                selectedLevel === level
                  ? 'bg-indigo-600 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-indigo-50 hover:text-indigo-600'
              }`}
            >
              {level}
            </button>
          ))}
        </div>
      </div>

      {/* Course Grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-20 text-gray-400">No courses found.</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {filtered.map((course) => (
            <div
              key={course.id}
              className="border border-gray-200 rounded-2xl p-6 hover:shadow-lg transition flex flex-col bg-white"
            >
              <div className="flex items-center justify-between mb-3">
                <span className={`text-xs font-semibold px-3 py-1 rounded-full ${levelColors[course.level]}`}>
                  {course.level}
                </span>
                <span className="text-xs text-gray-400">{course.duration}</span>
              </div>
              <h3 className="text-lg font-bold text-gray-800 mb-2">{course.title}</h3>
              <p className="text-sm text-gray-500 mb-6 flex-1">{course.description}</p>
              <div className="flex items-center justify-between mt-auto">
                <span className="text-indigo-600 font-bold text-xl">₹{course.price}</span>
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
      )}

    </div>
  )
}