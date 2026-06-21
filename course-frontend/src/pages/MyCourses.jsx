const dummyEnrolled = [
  {
    id: 1,
    slug: 'react-for-beginners',
    title: 'React for Beginners',
    level: 'Beginner',
    duration: '8 hours',
  },
]

export default function MyCourses() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-gray-800 mb-2">My Courses</h1>
      <p className="text-gray-500 mb-8">Your enrolled and approved courses.</p>

      {dummyEnrolled.length === 0 ? (
        <div className="text-center py-20 text-gray-400">
          No courses yet. Buy a course to get started!
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {dummyEnrolled.map((course) => (
            <div
              key={course.id}
              className="bg-white border border-gray-200 rounded-2xl p-6 flex flex-col gap-4"
            >
              <div>
                <span className="text-xs font-semibold bg-green-50 text-green-600 px-3 py-1 rounded-full">
                  {course.level}
                </span>
              </div>
              <h3 className="text-xl font-bold text-gray-800">{course.title}</h3>
              <p className="text-sm text-gray-400">{course.duration}</p>
              
                href={`/courses/${course.slug}`}
                className="w-full text-center bg-indigo-600 text-white py-3 rounded-xl font-semibold hover:bg-indigo-700 transition"
              <a>
                Start Learning
              </a>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}