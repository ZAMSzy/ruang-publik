
import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'

interface Article {
  id: number
  title: string
  category: string
  date: string
  description: string
  content: string
  image: string | null
}

const articleIds: Record<string, number> = {
  phishing: 1,
  teknologi: 2,
  privasi: 3,
}

const fallbackImages: Record<number, string> = {
  1: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=1200',
  2: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1200',
  3: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=1200',
}

function formatDate(date: string) {
  return new Date(date).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'Asia/Jakarta',
  })
}

function ArticleDetail() {
  const { id } = useParams()

  const [article, setArticle] = useState<Article | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchArticle = async () => {
      try {
        const articleId = articleIds[id || '']

        if (!articleId) {
          throw new Error('Artikel tidak ditemukan.')
        }

        const response = await fetch(
          `http://localhost:3000/api/articles/${articleId}`
        )

        if (!response.ok) {
          throw new Error('Gagal mengambil detail artikel.')
        }

        const result = await response.json()
        setArticle(result.data)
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

    fetchArticle()
  }, [id])

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-24 text-center text-slate-500">
        Memuat artikel...
      </div>
    )
  }

  if (error || !article) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-24 text-center">
        <h1 className="text-3xl font-bold text-slate-900">
          Artikel Tidak Ditemukan
        </h1>

        <p className="mt-3 text-slate-600">
          {error || 'Artikel yang kamu cari tidak tersedia.'}
        </p>

        <Link
          to="/berita"
          className="inline-block mt-6 text-blue-700 font-semibold"
        >
          Kembali ke Berita
        </Link>
      </div>
    )
  }

  return (
    <article className="max-w-4xl mx-auto px-6 py-16">
      <Link
        to="/berita"
        className="text-sm font-semibold text-blue-700 hover:underline"
      >
        ← Kembali ke Berita
      </Link>

      <header className="mt-10 border-b border-slate-300 pb-10">
        <p className="text-sm font-bold uppercase tracking-wider text-blue-700">
          {article.category}
        </p>

        <h1 className="mt-5 text-4xl md:text-6xl font-bold leading-tight tracking-tight text-slate-900">
          {article.title}
        </h1>

        <div className="mt-6 flex gap-5 text-sm text-slate-500">
          <span>{formatDate(article.date)}</span>
          <span>
            {Math.max(
              1,
              Math.ceil((article.content || '').trim().split(/\s+/).length / 200)
            )} menit membaca
          </span>
        </div>
      </header>

      <img
        src={
          article.image ||
          fallbackImages[article.id] ||
          fallbackImages[1]
        }
        alt={article.title}
        className="mt-10 w-full h-72 md:h-[450px] object-cover"
      />

      <div className="max-w-3xl mx-auto mt-12">
        <p className="text-lg leading-relaxed text-slate-600">
          {article.description}
        </p>

        <section className="mt-10 mb-10">
          <h2 className="text-2xl font-bold text-slate-900 mb-4">
            Isi Artikel
          </h2>

          <p className="text-base md:text-lg leading-relaxed text-slate-600">
            {article.content}
          </p>
        </section>
      </div>

      <div className="border-t border-slate-300 pt-8 mt-12">
        <p className="text-xs text-slate-500 leading-relaxed">
          Artikel ini merupakan konten simulasi untuk proyek portofolio
          Ruang Publik.
        </p>
      </div>
    </article>
  )
}

export default ArticleDetail
