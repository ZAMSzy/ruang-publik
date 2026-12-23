import { Link } from 'react-router-dom'
import FeaturedArticle from '../components/FeaturedArticle'
import CategorySection from '../components/CategorySection'
import LatestArticles from '../components/LatestArticles'
import AnnouncementSection from '../components/AnnouncementSection'

function Home() {
    return (
        <>
            {/* Hero Section */}
            <section className="max-w-7xl mx-auto px-6 py-20">
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-700 mb-5">
                    Informasi · Edukasi · Publik
                </p>

                <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-slate-900">
                    Ruang Publik.
                </h1>

                <p className="mt-6 text-lg md:text-xl text-slate-600">
                    Memahami informasi, membangun masyarakat digital.
                </p>

                <Link
                    to="/berita"
                    className="inline-block mt-8 bg-slate-900 text-white px-7 py-3 rounded-full text-sm hover:bg-blue-700 transition-colors"
                >
                    Jelajahi Informasi
                </Link>
            </section>

            <FeaturedArticle />
            <CategorySection />
            <LatestArticles />
            <AnnouncementSection />
        </>
    )
}

export default Home
