import { Link } from 'react-router-dom'

function Home() {
  return (
    <div className="max-w-2xl mx-auto text-center">
      <h1 className="text-4xl font-bold text-gray-900 mb-4">
        Spanish Flashcards
      </h1>
      <p className="text-lg text-gray-600 mb-8">
        Learn Spanish vocabulary through interactive flashcards and quizzes
      </p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Link
          to="/categories"
          className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          Study
        </Link>
        <Link
          to="/categories?mode=quiz"
          className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
        >
          Quiz
        </Link>
        <Link
          to="/stats"
          className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
        >
          Statistics
        </Link>
      </div>
    </div>
  )
}

export default Home

