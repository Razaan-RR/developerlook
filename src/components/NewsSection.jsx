import { useEffect, useState } from 'react'

const API_KEY = import.meta.env.VITE_NEWS_API_KEY

function NewsSection({ country = 'us' }) {
  const [articles, setArticles] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchNews = async () => {
      setLoading(true)
      setError('')
      try {
        const response = await fetch(
          `https://newsapi.org/v2/top-headlines?country=${country}&category=business&apiKey=${API_KEY}`,
        )
        const data = await response.json()

        if (data.status === 'error') {
          setError(data.message)
          setArticles([])
          return
        }

        setArticles(data.articles || [])
      } catch (err) {
        console.error('Fetch error:', err)
        setError('Failed to fetch news')
      } finally {
        setLoading(false)
      }
    }

    fetchNews()
  }, [country])

  return (
    <div className="px-6 py-10 max-w-7xl mx-auto">
      <h2 className="text-3xl font-bold mb-8">Top Headlines</h2>

      {loading && <p>Loading...</p>}
      {error && <p className="text-red-500">{error}</p>}

      {!loading && !error && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.map((article, index) => (
            <a
              key={index}
              href={article.url}
              target="_blank"
              rel="noopener noreferrer"
              className="card bg-base-100 shadow-xl hover:shadow-2xl transition duration-300"
            >
              <figure>
                <img
                  src={
                    article.urlToImage ||
                    'https://via.placeholder.com/400x200?text=No+Image'
                  }
                  alt={article.title}
                  className="h-48 w-full object-cover"
                />
              </figure>

              <div className="card-body">
                <div className="flex items-center justify-between">
                  <span className="badge badge-primary badge-outline">
                    Business
                  </span>
                  <span className="text-sm text-gray-500">
                    {article.source?.name}
                  </span>
                </div>

                <h2 className="card-title text-lg line-clamp-2">
                  {article.title}
                </h2>

                <p className="text-sm text-gray-600 line-clamp-3">
                  {article.description || 'No description available.'}
                </p>

                <p className="text-xs text-gray-400 mt-2">
                  {new Date(article.publishedAt).toDateString()}
                </p>
              </div>
            </a>
          ))}
        </div>
      )}
    </div>
  )
}

export default NewsSection
