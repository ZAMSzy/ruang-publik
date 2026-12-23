
import { useEffect, useState } from 'react'

interface Service {
  id: number
  number: string
  category: string
  title: string
  description: string
  label: string
  introduction: string
  steps: string[]
  note: string
}

function Services() {
  const [services, setServices] = useState<Service[]>([])
  const [selectedService, setSelectedService] =
    useState<Service | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const response = await fetch(
          'http://localhost:3000/api/services'
        )

        if (!response.ok) {
          throw new Error('Gagal mengambil data layanan.')
        }

        const result = await response.json()
        setServices(result.data)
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

    fetchServices()
  }, [])

  return (
    <div className="max-w-7xl mx-auto px-6 py-16">
      <section className="border-b border-slate-300 pb-12">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-700 mb-5">
          Informasi untuk Masyarakat
        </p>

        <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-slate-900">
          Layanan Publik.
        </h1>

        <p className="mt-6 text-lg text-slate-600 max-w-2xl leading-relaxed">
          Mengenal berbagai informasi, panduan, dan pengetahuan
          mengenai pelayanan publik yang mudah dipahami masyarakat.
        </p>
      </section>

      {!selectedService ? (
        <section className="py-12">
          <div className="mb-8">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-700 mb-3">
              Pusat Informasi
            </p>

            <h2 className="text-3xl font-bold text-slate-900">
              Panduan Layanan Masyarakat
            </h2>

            <p className="mt-3 text-slate-600">
              Pilih salah satu topik untuk membaca panduan lebih lanjut.
            </p>
          </div>

          {loading && (
            <p className="py-8 text-slate-500">
              Memuat panduan layanan...
            </p>
          )}

          {error && (
            <p className="py-8 text-red-600">
              {error}
            </p>
          )}

          {!loading && !error && services.length === 0 && (
            <p className="py-8 text-slate-500">
              Belum ada panduan layanan.
            </p>
          )}

          {!loading && !error && services.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-slate-300">
              {services.map((service) => (
                <button
                  key={service.id}
                  onClick={() => setSelectedService(service)}
                  className="text-left border-r border-b border-slate-300 p-7 md:p-9 min-h-64 flex flex-col justify-between hover:bg-slate-100 transition-colors"
                >
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-semibold text-blue-700">
                      {service.number}
                    </span>

                    <span className="text-xs border border-slate-300 rounded-full px-3 py-1 text-slate-600">
                      {service.label}
                    </span>
                  </div>

                  <div className="mt-10">
                    <p className="text-xs font-bold uppercase tracking-wider text-blue-700 mb-3">
                      {service.category}
                    </p>

                    <h3 className="text-2xl font-bold text-slate-900">
                      {service.title}
                    </h3>

                    <p className="mt-4 text-sm leading-relaxed text-slate-600">
                      {service.description}
                    </p>

                    <p className="mt-6 text-sm font-semibold text-blue-700">
                      Baca panduan →
                    </p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </section>
      ) : (
        <section className="py-12">
          <button
            onClick={() => setSelectedService(null)}
            className="text-sm font-semibold text-blue-700 hover:text-blue-900 mb-10"
          >
            ← Kembali ke daftar panduan
          </button>

          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-700">
              {selectedService.category}
            </p>

            <h2 className="mt-4 text-3xl md:text-5xl font-bold text-slate-900">
              {selectedService.title}
            </h2>

            <p className="mt-6 text-lg leading-relaxed text-slate-600">
              {selectedService.introduction}
            </p>

            <div className="mt-12">
              <h3 className="text-2xl font-bold text-slate-900">
                Tahapan yang Perlu Diketahui
              </h3>

              <ol className="mt-6 space-y-5">
                {selectedService.steps.map((step, index) => (
                  <li key={index} className="flex gap-5">
                    <span className="text-sm font-bold text-blue-700">
                      {String(index + 1).padStart(2, '0')}
                    </span>

                    <p className="text-slate-700 leading-relaxed">
                      {step}
                    </p>
                  </li>
                ))}
              </ol>
            </div>

            <div className="mt-12 bg-slate-100 p-6 md:p-8">
              <h3 className="font-bold text-slate-900">
                Hal yang Perlu Diperhatikan
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                {selectedService.note}
              </p>
            </div>
          </div>
        </section>
      )}

      <section className="bg-slate-100 p-8 md:p-12">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-700">
          Catatan Informasi
        </p>

        <h2 className="mt-5 text-3xl md:text-4xl font-bold text-slate-900 max-w-2xl">
          Informasi yang jelas membantu masyarakat memperoleh layanan dengan lebih baik.
        </h2>

        <p className="mt-5 text-slate-600 max-w-xl leading-relaxed">
          Ruang Publik merupakan proyek independen untuk edukasi dan
          portofolio. Konten panduan di halaman ini merupakan simulasi,
          bukan pengumuman atau petunjuk resmi instansi pemerintah.
        </p>
      </section>
    </div>
  )
}

export default Services
