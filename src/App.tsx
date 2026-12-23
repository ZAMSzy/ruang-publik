import ArticleDetail from './pages/ArticleDetail'
import { Routes, Route } from 'react-router-dom'


import Layout from './components/Layout'

import Home from './pages/Home'
import News from './pages/News'
import Literacy from './pages/Literacy'
import Services from './pages/Services'
import About from './pages/About'

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/artikel/:id" element={<ArticleDetail />} />
        <Route path="/" element={<Home />} />
        <Route path="/berita" element={<News />} />
        <Route path="/literasi" element={<Literacy />} />
        <Route path="/layanan" element={<Services />} />
        <Route path="/tentang" element={<About />} />
      </Route>
    </Routes>
  )
}

export default App
