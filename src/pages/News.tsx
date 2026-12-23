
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
  1: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=900',
  2: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=900',
  3: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=900',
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
  return `${minutes} menit`
}

function News() {
  const [newsArticles, setNewsArticles] = useState<Article[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [search, setSearch] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('Semua')
  const [sortOrder, setSortOrder] = useState('newest')
  const [currentPage, setCurrentPage] = useState(1)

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
        setNewsArticles(result.data)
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

  const categories = [
    'Semua',
    'Keamanan Digital',
    'Teknologi',
    'Privasi Digital',
  ]

  // Pencarian dan filter kategori
  const filteredArticles = newsArticles.filter((article) => {
    const matchesSearch =
      article.title.toLowerCase().includes(search.toLowerCase()) ||
      article.category.toLowerCase().includes(search.toLowerCase()) ||
      (article.description || '').toLowerCase().includes(search.toLowerCase())

    const matchesCategory =
      selectedCategory === 'Semua' ||
      article.category === selectedCategory

    return matchesSearch && matchesCategory
  })

  // Pengurutan artikel
  const sortedArticles = [...filteredArticles].sort((a, b) => {
    const dateA = new Date(a.date).getTime()
    const dateB = new Date(b.date).getTime()

    return sortOrder === 'newest'
      ? dateB - dateA
      : dateA - dateB
  })

  // Pagination
  const articlesPerPage = 2

  const totalPages = Math.ceil(
    sortedArticles.length / articlesPerPage
  )

  const startIndex = (currentPage - 1) * articlesPerPage

  const currentArticles = sortedArticles.slice(
    startIndex,
    startIndex + articlesPerPage
  )

  return (
    <div className="max-w-7xl mx-auto px-6 py-16">

      {/* Header */}
      <div className="max-w-3xl mb-12">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-700 mb-4">
          Informasi Terkini
        </p>

        <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-slate-900">
          Berita & Informasi.
        </h1>

        <p className="mt-5 text-lg text-slate-600 leading-relaxed">
          Temukan informasi dan perkembangan teknologi yang membantu
          masyarakat memahami dunia digital.
        </p>
      </div>

      {/* Search, Filter, dan Sorting */}
      <div className="flex flex-col md:flex-row gap-4 mb-10">

        {/* Pencarian */}
        <input
          type="text"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value)
            setCurrentPage(1)
          }}
          placeholder="Cari berita atau informasi..."
          className="flex-1 px-5 py-3 border border-slate-300 bg-white rounded-sm outline-none focus:border-blue-700"
        />

        {/* Filter Kategori */}
        <select
          value={selectedCategory}
          onChange={(e) => {
            setSelectedCategory(e.target.value)
            setCurrentPage(1)
          }}
          className="px-5 py-3 border border-slate-300 bg-white rounded-sm outline-none focus:border-blue-700"
        >
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>

        {/* Sorting */}
        <select
          value={sortOrder}
          onChange={(e) => {
            setSortOrder(e.target.value)
            setCurrentPage(1)
          }}
          className="px-5 py-3 border border-slate-300 bg-white rounded-sm outline-none focus:border-blue-700"
        >
          <option value="newest">Terbaru</option>
          <option value="oldest">Terlama</option>
        </select>
      </div>

      {/* Status Loading dan Error */}
      {loading && (
        <p className="py-10 text-center text-slate-500">
          Memuat artikel...
        </p>
      )}

      {error && (
        <p className="py-10 text-center text-red-600">
          {error}
        </p>
      )}

      {!loading && !error && (
        <>
          {/* Informasi Jumlah Artikel */}
          <div className="mb-6 flex items-center justify-between">
            <p className="text-sm text-slate-500">
              Menampilkan {currentArticles.length} dari {sortedArticles.length} artikel
            </p>
          </div>

          {/* Daftar Artikel */}
          {sortedArticles.length > 0 ? (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

                {currentArticles.map((article) => (
                  <article key={article.id} className="group">
                    <Link
                      to={`/artikel/${articleSlugs[article.id] ?? article.id}`}
                      className="block"
                    >
                      <div className="overflow-hidden rounded-sm">
                        <img
                          src={
                            article.image ||
                            fallbackImages[article.id] ||
                            'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=900'
                          }
                          alt={article.title}
                          className="w-full h-60 object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>

                      <div className="mt-5">
                        <p className="text-xs font-bold uppercase tracking-widest text-blue-700">
                          {article.category}
                        </p>

                        <h2 className="mt-3 text-xl font-bold leading-snug text-slate-900 group-hover:text-blue-700 transition-colors">
                          {article.title}
                        </h2>

                        <p className="mt-3 text-sm leading-relaxed text-slate-600">
                          {article.description}
                        </p>

                        <div className="mt-5 flex items-center justify-between text-xs text-slate-500">
                          <span>{formatDate(article.date)}</span>
                          <span>
                            {getReadTime(article.content || article.description)} membaca
                          </span>
                        </div>

                        <p className="mt-5 text-sm font-semibold text-blue-700">
                          Baca selengkapnya →
                        </p>
                      </div>
                    </Link>
                  </article>
                ))}

              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex justify-center items-center gap-4 mt-12">

                  <button
                    onClick={() =>
                      setCurrentPage((page) => page - 1)
                    }
                    disabled={currentPage === 1}
                    className="px-5 py-2 border border-slate-300 rounded-sm text-sm disabled:opacity-40 disabled:cursor-not-allowed hover:bg-slate-100"
                  >
                    Sebelumnya
                  </button>

                  <span className="text-sm text-slate-600">
                    Halaman {currentPage} dari {totalPages}
                  </span>

                  <button
                    onClick={() =>
                      setCurrentPage((page) => page + 1)
                    }
                    disabled={currentPage === totalPages}
                    className="px-5 py-2 border border-slate-300 rounded-sm text-sm disabled:opacity-40 disabled:cursor-not-allowed hover:bg-slate-100"
                  >
                    Berikutnya
                  </button>

                </div>
              )}
            </>
          ) : (
            // Jika artikel tidak ditemukan
            <div className="py-20 text-center">
              <h2 className="text-2xl font-bold text-slate-900">
                Artikel Tidak Ditemukan
              </h2>

              <p className="mt-3 text-slate-600">
                Coba gunakan kata kunci atau kategori lainnya.
              </p>
            </div>
          )}
        </>
      )}

      {/* Keterangan */}
      <div className="mt-16 border-t border-slate-200 pt-6">
        <p className="text-xs text-slate-500 leading-relaxed">
          Konten berita pada website Ruang Publik ini merupakan simulasi
          untuk keperluan proyek portofolio.
        </p>
      </div>

    </div>
  )
}

export default News
