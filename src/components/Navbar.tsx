
import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const navItems = [
    { label: 'Beranda', path: '/' },
    { label: 'Berita', path: '/berita' },
    { label: 'Literasi Digital', path: '/literasi' },
    { label: 'Layanan Publik', path: '/layanan' },
    { label: 'Tentang', path: '/tentang' },
  ]

  const navClass = ({ isActive }: { isActive: boolean }) =>
    isActive
      ? 'text-blue-700 font-bold'
      : 'text-slate-600 hover:text-blue-700 transition-colors'

  return (
    <header className="relative w-full border-b border-slate-200 bg-[#faf9f6]">
      <nav className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
        {/* Logo */}
        <Link
          to="/"
          className="text-2xl font-bold tracking-tight text-slate-900"
          onClick={() => setIsMenuOpen(false)}
        >
          RUANG PUBLIK<span className="text-blue-700">.</span>
        </Link>

        {/* Navigasi Desktop */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={navClass}
            >
              {item.label}
            </NavLink>
          ))}
        </div>

        {/* Tombol Desktop */}
        <Link
          to="/berita"
          className="hidden md:inline-block bg-slate-900 text-white px-5 py-2.5 rounded-full text-sm hover:bg-blue-700 transition-colors"
        >
          Jelajahi
        </Link>

        {/* Tombol Hamburger Mobile */}
        <button
          type="button"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden text-slate-900 p-2"
          aria-label={isMenuOpen ? 'Tutup menu' : 'Buka menu'}
          aria-expanded={isMenuOpen}
        >
          {isMenuOpen ? (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="26"
              height="26"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          ) : (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="26"
              height="26"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <path d="M4 6h16" />
              <path d="M4 12h16" />
              <path d="M4 18h16" />
            </svg>
          )}
        </button>
      </nav>

      {/* Menu Mobile */}
      {isMenuOpen && (
        <div className="md:hidden border-t border-slate-200 bg-[#faf9f6] px-6 py-5">
          <div className="flex flex-col gap-5 text-sm font-medium">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                className={navClass}
                onClick={() => setIsMenuOpen(false)}
              >
                {item.label}
              </NavLink>
            ))}

            <Link
              to="/berita"
              onClick={() => setIsMenuOpen(false)}
              className="bg-slate-900 text-white px-5 py-3 rounded-full text-center hover:bg-blue-700 transition-colors"
            >
              Jelajahi
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}

export default Navbar
