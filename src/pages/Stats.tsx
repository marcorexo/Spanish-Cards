import { Link } from 'react-router-dom'

function Stats() {
  return (
    <div className="max-w-2xl mx-auto text-center">
      <h2 className="text-2xl font-bold text-gray-900 mb-4">Statistics</h2>
      <p className="text-gray-600 mb-4">Statistics page coming soon...</p>
      <Link
        to="/"
        className="text-blue-600 hover:text-blue-800 underline"
      >
        ← Back to Home
      </Link>
    </div>
  )
}

export default Stats

