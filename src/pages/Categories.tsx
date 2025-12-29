import { Link, useSearchParams, useNavigate } from 'react-router-dom'

const categories = [
  { id: 'animals', name: 'Animals', description: 'Learn animal names in Spanish' },
  { id: 'food', name: 'Food', description: 'Learn food vocabulary in Spanish' },
  { id: 'verbs', name: 'Verbs', description: 'Learn Spanish verbs' },
]

function Categories() {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const mode = searchParams.get('mode') || 'study'

  const handleCategoryClick = (categoryId: string) => {
    if (mode === 'quiz') {
      navigate(`/quiz/${categoryId}`)
    } else {
      navigate(`/study/${categoryId}`)
    }
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-6">
        <Link
          to="/"
          className="text-blue-600 hover:text-blue-800 underline"
        >
          ← Back to Home
        </Link>
      </div>
      <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
        Select a Category
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => handleCategoryClick(category.id)}
            className="p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow text-left"
          >
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              {category.name}
            </h3>
            <p className="text-gray-600">{category.description}</p>
          </button>
        ))}
      </div>
    </div>
  )
}

export default Categories

