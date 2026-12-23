
import { Link } from 'react-router-dom'

const categories = [
  {
    number: '01',
    title: 'Berita dan Informasi',
    description: 'Mengikuti perkembangan informasi dan peristiwa terkini.',
    path: '/berita',
  },
  {
    number: '02',
    title: 'Literasi Digital',
    description: 'Memahami keamanan, privasi, dan kecakapan digital.',
    path: '/literasi',
  },
  {
    number: '03',
    title: 'Layanan Publik',
    description: 'Mengenal panduan dan informasi pelayanan masyarakat.',
    path: '/layanan',
  },
  {
    number: '04',
    title: 'Pengetahuan',
    description: 'Menjelajahi wawasan dan pengetahuan umum.',
    path: '/literasi',
  },
]

function CategorySection() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-16">
      <div className="border-t border-slate-300 pt-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-700 mb-4">
              Jelajahi
            </p>

            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900">
              Temukan Informasi
            </h2>
          </div>

          <p className="text-slate-600 max-w-md leading-relaxed">
            Berbagai informasi dan pengetahuan untuk membantu masyarakat
            memahami dunia digital dan layanan publik.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-slate-300">
          {categories.map((category) => (
            <Link
              key={category.number}
              to={category.path}
              className="group min-h-56 border-r border-b border-slate-300 p-6 flex flex-col justify-between hover:bg-slate-100 transition-colors"
            >
              <span className="text-sm text-blue-700 font-semibold">
                {category.number}
              </span>

              <div>
                <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-blue-700 transition-colors">
                  {category.title}
                </h3>

                <p className="text-sm text-slate-600 leading-relaxed">
                  {category.description}
                </p>
              </div>

              <span className="self-end text-xl text-slate-500 group-hover:text-blue-700 group-hover:translate-x-1 transition-all">
                →
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

export default CategorySection
