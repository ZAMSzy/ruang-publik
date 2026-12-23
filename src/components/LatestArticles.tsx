
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

interface Article {
  id: number
  title: string
  category: string
  date: string
  description: string
  content: string
  image: string | null
}

const fallbackImages: Record<number, string> = {
  1: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800',
  2: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800',
  3: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800',
}

const articleSlugs: Record<number, string> = {
  1: 'phishing',
  2: 'teknologi',
  3: 'privasi',
}

function formatDate(date: string) {
  return new Date(date).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'Asia/Jakarta',
  })
}

function getReadTime(content: string) {
  const words = content.trim().split(/\s+/).length
  const minutes = Math.max(1, Math.ceil(words / 200))

  return `${minutes} menit membaca`
}

function LatestArticles() {
  const [articles, setArticles] = useState<Article[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchArticles = async () => {
      try {
        const response = await fetch(
          'http://localhost:3000/api/articles'
        )

        if (!response.ok) {
          throw new Error('Gagal mengambil data artikel.')
        }

        const result = await response.json()
        setArticles(result.data)
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : 'Terjadi kesalahan.'
        )
      } finally {
        setLoading(false)
      }
    }

    fetchArticles()
  }, [])

  return (
    <section className="max-w-7xl mx-auto px-6 py-20">
      <div className="border-t border-slate-300 pt-8">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-700 mb-4">
              Bacaan Terbaru
            </p>

            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900">
              Artikel Terkini
            </h2>
          </div>

          <Link
            to="/berita"
            className="hidden sm:block text-sm font-semibold text-slate-900 hover:text-blue-700"
          >
            Lihat Semua →
          </Link>
        </div>

        {loading && (
          <p className="text-slate-500">
            Memuat artikel...
          </p>
        )}

        {error && (
          <p className="text-red-600">
            {error}
          </p>
        )}

        {!loading && !error && articles.length === 0 && (
          <p className="text-slate-500">
            Belum ada artikel tersedia.
          </p>
        )}

        {!loading && !error && articles.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {articles.map((article) => (
              <Link
                key={article.id}
                to={`/artikel/${articleSlugs[article.id] ?? article.id}`}
                className="group block"
              >
                <article>
                  <div className="overflow-hidden mb-5">
                    <img
                      src={
                        article.image ||
                        fallbackImages[article.id] ||
                        'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800'
                      }
                      alt={article.title}
                      className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>

                  <div className="flex items-center gap-3 text-xs mb-4">
                    <span className="font-bold uppercase tracking-wider text-blue-700">
                      {article.category}
                    </span>

                    <span className="text-slate-400">•</span>

                    <span className="text-slate-500">
                      {formatDate(article.date)}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold leading-snug text-slate-900 group-hover:text-blue-700 transition-colors">
                    {article.title}
                  </h3>

                  <p className="text-sm text-slate-500 mt-4">
                    {getReadTime(article.content || article.description)}
                  </p>

                  <p className="mt-5 text-sm font-semibold text-blue-700">
                    Baca Artikel →
                  </p>
                </article>
              </Link>
            ))}
          </div>
        )}

        <Link
          to="/berita"
          className="inline-block sm:hidden mt-8 text-sm font-semibold text-slate-900 hover:text-blue-700"
        >
          Lihat Semua Artikel →
        </Link>
      </div>
    </section>
  )
}

export default LatestArticles
