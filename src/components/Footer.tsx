import { Link } from 'react-router-dom'
function Footer() {
  return (
    <footer className="bg-slate-900 text-white mt-16">
      <div className="max-w-7xl mx-auto px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">
              RUANG PUBLIK<span className="text-blue-400">.</span>
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-slate-400 max-w-sm">
              Memahami informasi, membangun masyarakat digital.
              Ruang untuk memperoleh wawasan, informasi, dan
              pengetahuan seputar kehidupan digital.
            </p>
          </div>

          <div>
            <h3 className="font-bold mb-5">Navigasi</h3>
            <ul className="space-y-3 text-sm text-slate-400">
              <li><Link to="/" className="hover:text-white">Beranda</Link></li>
              <li><Link to="/berita" className="hover:text-white">Berita</Link></li>
              <li><Link to="/literasi" className="hover:text-white">Literasi Digital</Link></li>
              <li><Link to="/layanan" className="hover:text-white">Layanan Publik</Link></li>
              <li><Link to="/tentang" className="hover:text-white">Tentang</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold mb-5">Tentang Proyek</h3>
            <p className="text-sm leading-relaxed text-slate-400">
              Ruang Publik merupakan proyek website
              independen untuk keperluan pembelajaran
              dan portofolio pengembangan web.
            </p>
          </div>
        </div>

        <div className="border-t border-slate-700 mt-12 pt-6 flex flex-col md:flex-row justify-between gap-3 text-xs text-slate-500">
          <p>© 2026 Ruang Publik. Proyek portofolio.</p>
          <p>Dibangun untuk mendukung literasi informasi digital.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
