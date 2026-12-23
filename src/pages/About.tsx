
function About() {
  const values = [
    {
      number: '01',
      title: 'Informasi',
      description:
        'Menyajikan informasi yang terstruktur agar lebih mudah ditemukan dan dipahami.',
    },
    {
      number: '02',
      title: 'Edukasi',
      description:
        'Mendorong peningkatan pengetahuan dan kemampuan masyarakat dalam dunia digital.',
    },
    {
      number: '03',
      title: 'Kesadaran Digital',
      description:
        'Mengajak masyarakat menggunakan teknologi secara kritis, aman, dan bertanggung jawab.',
    },
  ]

  const technologies = [
    'React',
    'TypeScript',
    'Vite',
    'Tailwind CSS',
    'React Router',
  ]

  return (
    <div className="max-w-7xl mx-auto px-6 py-16">
      <section className="border-b border-slate-300 pb-16">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-700 mb-5">
          Mengenal Lebih Dekat
        </p>

        <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-slate-900">
          Tentang Ruang Publik.
        </h1>

        <p className="mt-8 text-xl md:text-2xl leading-relaxed text-slate-600 max-w-3xl">
          Sebuah ruang digital untuk memahami informasi,
          memperluas wawasan, dan membangun masyarakat
          yang lebih cerdas dalam menggunakan teknologi.
        </p>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-12 py-16">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-700 mb-4">
            Latar Belakang
          </p>

          <h2 className="text-3xl font-bold text-slate-900">
            Mengapa Ruang Publik Dibuat?
          </h2>
        </div>

        <div>
          <p className="text-base leading-relaxed text-slate-600">
            Perkembangan teknologi membuat masyarakat semakin mudah
            memperoleh dan membagikan informasi. Namun, kemudahan
            tersebut juga menghadirkan tantangan dalam memahami
            kebenaran informasi, menjaga keamanan digital, dan
            memanfaatkan teknologi secara bijak.
          </p>

          <p className="mt-5 text-base leading-relaxed text-slate-600">
            Ruang Publik dikembangkan sebagai konsep portal informasi
            dan edukasi digital yang membantu masyarakat memperoleh
            wawasan melalui konten yang terstruktur dan mudah dipahami.
          </p>
        </div>
      </section>

      <section className="bg-slate-900 text-white p-8 md:p-14">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-300 mb-5">
          Tujuan Kami
        </p>

        <h2 className="text-3xl md:text-5xl font-bold leading-tight max-w-3xl">
          Memahami informasi, membangun masyarakat digital.
        </h2>

        <p className="mt-7 text-slate-300 leading-relaxed max-w-2xl">
          Menghadirkan informasi, edukasi, dan pengetahuan
          yang dapat membantu masyarakat menjadi pengguna
          teknologi yang kritis, aman, dan bertanggung jawab.
        </p>
      </section>

      <section className="py-16">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-700 mb-4">
          Nilai Utama
        </p>

        <h2 className="text-3xl font-bold text-slate-900 mb-10">
          Prinsip Pengembangan Ruang Publik
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 border-t border-l border-slate-300">
          {values.map((value) => (
            <article
              key={value.number}
              className="border-r border-b border-slate-300 p-7 min-h-56"
            >
              <span className="text-sm font-semibold text-blue-700">
                {value.number}
              </span>

              <h3 className="mt-8 text-xl font-bold text-slate-900">
                {value.title}
              </h3>

              <p className="mt-4 text-sm leading-relaxed text-slate-600">
                {value.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="py-12 border-t border-slate-300">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-700 mb-4">
          Ruang Lingkup
        </p>

        <h2 className="text-3xl font-bold text-slate-900 mb-10">
          Apa yang Ada di Ruang Publik?
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-slate-300">
          {[
            'Berita dan Informasi',
            'Literasi Digital',
            'Layanan Publik',
            'Pengetahuan Umum',
          ].map((item, index) => (
            <div
              key={item}
              className="border-r border-b border-slate-300 p-6 min-h-36"
            >
              <span className="text-sm font-semibold text-blue-700">
                0{index + 1}
              </span>

              <h3 className="mt-8 text-lg font-bold text-slate-900">
                {item}
              </h3>
            </div>
          ))}
        </div>
      </section>

      <section className="py-12 border-t border-slate-300">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-700 mb-4">
          Teknologi Pengembangan
        </p>

        <h2 className="text-3xl font-bold text-slate-900">
          Dibangun Menggunakan Teknologi Web
        </h2>

        <p className="mt-4 text-slate-600 max-w-2xl leading-relaxed">
          Ruang Publik dikembangkan menggunakan beberapa teknologi
          web modern untuk membangun antarmuka yang responsif
          dan mudah dikembangkan.
        </p>

        <div className="flex flex-wrap gap-3 mt-8">
          {technologies.map((technology) => (
            <span
              key={technology}
              className="px-5 py-3 border border-slate-300 text-sm font-semibold text-slate-700"
            >
              {technology}
            </span>
          ))}
        </div>
      </section>

      <section className="border-t border-slate-300 pt-10 pb-4">
        <p className="text-sm text-slate-500 leading-relaxed">
          Ruang Publik merupakan proyek pengembangan website independen
          untuk pembelajaran dan portofolio di bidang teknologi informasi.
          Website ini bukan portal resmi instansi pemerintah.
        </p>
      </section>
    </div>
  )
}

export default About
