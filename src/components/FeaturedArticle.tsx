import { Link } from 'react-router-dom'

function FeaturedArticle() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-16">
      <div className="border-t border-slate-300 pt-8">

        <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-700 mb-8">
          Sorotan Utama
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">

          {/* Gambar Artikel */}
          <div className="overflow-hidden rounded-sm">
            <img
              src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1200"
              alt="Seseorang menggunakan teknologi digital"
              className="w-full h-[280px] md:h-[400px] object-cover"
            />
          </div>

          {/* Informasi Artikel */}
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-blue-700 mb-5">
              Literasi Digital
            </p>

            <h2 className="text-3xl md:text-5xl font-bold leading-tight tracking-tight text-slate-900">
              Menjadi Masyarakat Cerdas di Era Informasi Digital
            </h2>

            <p className="mt-6 text-base md:text-lg leading-relaxed text-slate-600">
              Di tengah derasnya arus informasi, kemampuan untuk memahami,
              memilah, dan menggunakan informasi secara bijak menjadi
              keterampilan penting bagi masyarakat.
            </p>

            <div className="mt-8 flex items-center justify-between border-t border-slate-300 pt-5">
              <span className="text-sm text-slate-500">
                21 Desember 2026
              </span>

              <Link
                to="/artikel/masyarakat-cerdas"
                className="text-sm font-semibold text-slate-900 hover:text-blue-700 transition-colors"
              >
                Baca Artikel →
              </Link>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

export default FeaturedArticle
