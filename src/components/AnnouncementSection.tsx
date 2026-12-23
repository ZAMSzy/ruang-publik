
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

interface Announcement {
  id: number
  date: string
  category: string
  title: string
  status: string
}

function AnnouncementSection() {
  const [announcements, setAnnouncements] = useState<Announcement[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchAnnouncements = async () => {
      try {
        const response = await fetch(
          'http://localhost:3000/api/announcements'
        )

        if (!response.ok) {
          throw new Error('Gagal mengambil data pengumuman.')
        }

        const result = await response.json()
        setAnnouncements(result.data)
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

    fetchAnnouncements()
  }, [])

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('id-ID', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
      timeZone: 'Asia/Jakarta',
    })
  }

  return (
    <section className="max-w-7xl mx-auto px-6 py-16">
      <div className="border-t border-slate-300 pt-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-700 mb-4">
              Informasi Publik
            </p>

            <h2 className="text-3xl font-bold tracking-tight text-slate-900">
              Pengumuman dan Pemberitahuan
            </h2>

            <p className="mt-5 text-slate-600 leading-relaxed">
              Temukan berbagai informasi dan pemberitahuan yang
              perlu diketahui oleh masyarakat.
            </p>
          </div>

          <div className="md:col-span-2">
            {loading && (
              <p className="py-6 text-slate-500">
                Memuat pengumuman...
              </p>
            )}

            {error && (
              <p className="py-6 text-red-600">
                {error}
              </p>
            )}

            {!loading && !error && announcements.length === 0 && (
              <p className="py-6 text-slate-500">
                Belum ada pengumuman.
              </p>
            )}

            {!loading && !error && announcements.map((item) => (
              <article
                key={item.id}
                className="border-t border-slate-300 py-6 group"
              >
                <div className="flex flex-wrap items-center gap-3 text-xs mb-3">
                  <span className="font-bold uppercase tracking-wider text-blue-700">
                    {item.category}
                  </span>

                  <span className="text-slate-400">•</span>

                  <span className="text-slate-500">
                    {formatDate(item.date)}
                  </span>
                </div>

                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-lg md:text-xl font-bold text-slate-900 group-hover:text-blue-700 transition-colors">
                    {item.title}
                  </h3>

                  <span className="text-xs border border-slate-300 px-3 py-1 rounded-full text-slate-600 whitespace-nowrap">
                    {item.status}
                  </span>
                </div>
              </article>
            ))}

            <div className="border-t border-slate-300 pt-6">
              <Link
                to="/layanan"
                className="text-sm font-semibold text-slate-900 hover:text-blue-700"
              >
                Lihat Semua Pengumuman →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default AnnouncementSection
