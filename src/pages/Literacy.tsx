
import { useEffect, useState } from 'react'

interface LiteracyContent {
  heading: string
  paragraph: string
}

interface LiteracyTopic {
  id: number
  slug: string
  number: string
  category: string
  title: string
  description: string
  tag: string
  content: LiteracyContent[]
}

function Literacy() {
  const [literacyTopics, setLiteracyTopics] = useState<LiteracyTopic[]>([])
  const [search, setSearch] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('Semua')
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // Mengambil materi literasi dari backend
  useEffect(() => {
    const fetchLiteracy = async () => {
      try {
        const response = await fetch('http://localhost:3000/api/literacy')

        if (!response.ok) {
          throw new Error('Gagal mengambil materi literasi.')
        }

        const result = await response.json()
        setLiteracyTopics(result.data)
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : 'Terjadi kesalahan saat mengambil data.'
        )
      } finally {
        setLoading(false)
      }
    }

    fetchLiteracy()
  }, [])

  // Membuat daftar kategori berdasarkan data
  const categories = [
    'Semua',
    ...Array.from(new Set(literacyTopics.map((topic) => topic.category))),
  ]

  // Pencarian dan filter kategori
  const filteredTopics = literacyTopics.filter((topic) => {
    const matchesSearch =
      topic.title.toLowerCase().includes(search.toLowerCase()) ||
      topic.description.toLowerCase().includes(search.toLowerCase())

    const matchesCategory =
      selectedCategory === 'Semua' ||
      topic.category === selectedCategory

    return matchesSearch && matchesCategory
  })

  const activeTopic = literacyTopics.find(
    (topic) => topic.slug === selectedTopic
  )

  // Tampilan detail materi
  if (activeTopic) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-16">
        <button
          onClick={() => setSelectedTopic(null)}
          className="text-sm font-semibold text-blue-700 hover:underline"
        >
          ← Kembali ke Literasi Digital
        </button>

        <header className="mt-10 border-b border-slate-300 pb-10">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-700">
            {activeTopic.category}
          </p>

          <h1 className="mt-5 text-4xl md:text-5xl font-bold tracking-tight text-slate-900">
            {activeTopic.title}
          </h1>

          <p className="mt-6 text-lg text-slate-600 leading-relaxed">
            {activeTopic.description}
          </p>
        </header>

        <div className="max-w-3xl mx-auto mt-12">
          {activeTopic.content.map((section, index) => (
            <section key={index} className="mb-10">
              <h2 className="text-2xl font-bold text-slate-900">
                {section.heading}
              </h2>

              <p className="mt-4 text-base leading-relaxed text-slate-600">
                {section.paragraph}
              </p>
            </section>
          ))}
        </div>

        <div className="border-t border-slate-300 pt-6 mt-12">
          <p className="text-xs text-slate-500 leading-relaxed">
            Materi ini merupakan konten edukasi simulasi untuk proyek
            portofolio Ruang Publik.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-16">
      {/* Hero */}
      <section className="border-b border-slate-300 pb-12">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-700 mb-5">
          Pengetahuan dan Edukasi
        </p>

        <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-slate-900">
          Literasi Digital.
        </h1>

        <p className="mt-6 text-lg text-slate-600 max-w-2xl leading-relaxed">
          Membangun pemahaman masyarakat dalam menggunakan teknologi
          secara aman, bijak, kritis, dan bertanggung jawab.
        </p>
      </section>

      {/* Topik Literasi */}
      <section className="py-12">
        <div className="mb-8">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-700 mb-3">
            Jelajahi Pengetahuan
          </p>

          <h2 className="text-3xl font-bold text-slate-900">
            Topik Literasi Digital
          </h2>
        </div>

        {/* Pencarian dan Filter */}
        <div className="flex flex-col md:flex-row gap-4 mb-10">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari materi literasi..."
            className="flex-1 px-5 py-3 border border-slate-300 bg-white rounded-sm outline-none focus:border-blue-700"
          />

          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="px-5 py-3 border border-slate-300 bg-white rounded-sm outline-none focus:border-blue-700"
          >
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        {/* Status pengambilan data */}
        {loading ? (
          <p className="py-16 text-center text-slate-500">
            Memuat materi literasi...
          </p>
        ) : error ? (
          <p className="py-16 text-center text-red-600">
            {error}
          </p>
        ) : filteredTopics.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-slate-300">
            {filteredTopics.map((topic) => (
              <button
                key={topic.id}
                type="button"
                onClick={() => setSelectedTopic(topic.slug)}
                className="text-left border-r border-b border-slate-300 p-7 md:p-9 min-h-64 flex flex-col justify-between hover:bg-white transition-colors"
              >
                <div className="flex justify-between items-center">
                  <span className="text-sm font-semibold text-blue-700">
                    {topic.number}
                  </span>

                  <span className="text-xs border border-slate-300 rounded-full px-3 py-1 text-slate-600">
                    {topic.tag}
                  </span>
                </div>

                <div className="mt-10">
                  <p className="text-xs font-bold uppercase tracking-wider text-blue-700 mb-3">
                    {topic.category}
                  </p>

                  <h3 className="text-2xl font-bold text-slate-900">
                    {topic.title}
                  </h3>

                  <p className="mt-4 text-sm leading-relaxed text-slate-600">
                    {topic.description}
                  </p>

                  <p className="mt-5 text-sm font-semibold text-blue-700">
                    Pelajari materi →
                  </p>
                </div>
              </button>
            ))}
          </div>
        ) : (
          <div className="py-20 text-center">
            <h3 className="text-2xl font-bold text-slate-900">
              Materi Tidak Ditemukan
            </h3>

            <p className="mt-3 text-slate-600">
              Coba gunakan kata kunci atau kategori lainnya.
            </p>
          </div>
        )}
      </section>

      {/* Ruang Belajar */}
      <section className="bg-slate-900 text-white p-8 md:p-12">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-300">
          Ruang Belajar
        </p>

        <h2 className="mt-5 text-3xl md:text-4xl font-bold max-w-2xl">
          Menjadi masyarakat yang cerdas dan bertanggung jawab di era digital.
        </h2>

        <p className="mt-5 text-slate-300 max-w-xl leading-relaxed">
          Literasi digital bukan sekadar kemampuan menggunakan teknologi,
          tetapi juga kemampuan memahami informasi dan mengambil keputusan
          secara bijak.
        </p>
      </section>

      {/* Keterangan */}
      <p className="mt-8 text-xs text-slate-500 leading-relaxed">
        Materi pada halaman ini merupakan konten simulasi untuk proyek
        portofolio Ruang Publik.
      </p>
    </div>
  )
}

export default Literacy
