import { useParams, Link } from 'react-router-dom'

function Quiz() {
  const { category } = useParams<{ category: string }>()

  return (
    <div className="max-w-2xl mx-auto text-center">
      <h2 className="text-2xl font-bold text-gray-900 mb-4">
        Quiz Mode - {category}
      </h2>
      <p className="text-gray-600 mb-4">Quiz mode coming soon...</p>
      <Link
        to="/categories"
        className="text-blue-600 hover:text-blue-800 underline"
      >
        ← Back to Categories
      </Link>
    </div>
  )
}

export default Quiz

